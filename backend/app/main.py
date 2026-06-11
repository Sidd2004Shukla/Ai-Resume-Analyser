from fastapi import FastAPI, UploadFile, File, Form, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session
from typing import Optional
import pdfplumber
import pytesseract
from PIL import Image
import io
from datetime import datetime
import sys
import os

# Add the current directory to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Import everything we need
from app.database import engine, Base, get_db
from app import models
from app.routers import auth, analyze, advanced


# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Resume Analyzer API",
    description="Premium SaaS AI Resume Analyzer with all features",
    version="2.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers (temporarily disabled to avoid import errors)
# app.include_router(auth.router, prefix="/api")
# app.include_router(analyze.router, prefix="/api")
# app.include_router(advanced.router, prefix="/api")


# Import resume checker (kept exactly as original, untouched)
sys.path.append(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
try:
    from resume_checker import analyze_resume as original_analyze_resume
except ImportError:
    # Fallback: if resume_checker not in parent dir, let's copy the function here directly (from original)
    def original_analyze_resume(resume_text, job_desc, pdl_data=None):
        import traceback
        try:
            resume = resume_text.lower() if resume_text else ""
            job_desc = job_desc.lower() if job_desc else ""
            skills_db = ["python","machine learning","sql","tensorflow","pandas","numpy","java","c++","aws","docker","kubernetes"]
            
            resume_skills = [s for s in skills_db if s in resume]
            job_skills = [s for s in skills_db if s in job_desc]
            
            matched = [s for s in job_skills if s in resume_skills]
            missing = [s for s in job_skills if s not in resume_skills]
            match_score = int((len(matched)/len(job_skills))*100) if job_skills else 0
            resume_score = min(len(resume_skills)*10, 100)
            
            return {
                "resume_score": resume_score,
                "match_score": match_score,
                "skills": resume_skills,
                "missing": missing,
                "linkedin_profile": None,
                "linkedin_skills": [],
                "linkedin_suggestions": [],
                "linkedin_error": None
            }
        except Exception as e:
            return {
                "resume_score": 0,
                "match_score": 0,
                "skills": [],
                "missing": [],
                "linkedin_profile": None,
                "linkedin_skills": [],
                "linkedin_suggestions": [f"Error: {str(e)}"],
                "linkedin_error": str(e)
            }


# Utility functions for text extraction
def extract_text_from_pdf(file_content):
    text = ""
    with pdfplumber.open(io.BytesIO(file_content)) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text
    return text


def extract_text_from_image(file_content):
    image = Image.open(io.BytesIO(file_content))
    return pytesseract.image_to_string(image)


# Root endpoint for health check
@app.get("/", tags=["Health"])
async def root():
    return {"status": "online", "message": "AI Resume Analyzer is running! 🚀"}


@app.get("/health", tags=["Health"])
async def health_check():
    return {"status": "healthy"}


# Simple public analyze endpoint that uses the original resume checker
@app.post("/analyze", tags=["Analysis"])
async def analyze_public(
    resume_file: Optional[UploadFile] = File(None),
    job_desc: str = Form(""),
    linkedin_url: Optional[str] = Form(None)
):
    resume_text = ""
    if resume_file:
        content = await resume_file.read()
        filename = resume_file.filename.lower()
        try:
            if filename.endswith(".pdf"):
                resume_text = extract_text_from_pdf(content)
            elif filename.endswith((".png", ".jpg", ".jpeg")):
                resume_text = extract_text_from_image(content)
        except Exception as e:
            return JSONResponse(status_code=400, content={"error": f"File processing failed: {str(e)}"})
    
    try:
        result = original_analyze_resume(resume_text, job_desc, None)
        return result
    except Exception as e:
        return JSONResponse(status_code=500, content={"error": f"Analysis failed: {str(e)}"})


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8080, reload=True)
