import os
import requests
from dotenv import load_dotenv
from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional
import pdfplumber
import pytesseract
from PIL import Image
import io
import traceback
from resume_checker import analyze_resume as original_analyze

load_dotenv()

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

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

@app.get("/")
async def root():
    return {"message": "AI Resume Analyzer API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/analyze")
async def analyze(
    resume_file: Optional[UploadFile] = File(None),
    job_desc: str = Form(""),
    linkedin_url: Optional[str] = Form(None),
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
            return {"error": str(e), "ats_score": 0}

    pdl_data = None
    if linkedin_url:
        try:
            pdl_data = None
        except Exception as e:
            pass

    try:
        result = original_analyze(resume_text, job_desc, pdl_data)
        return result
    except Exception as e:
        return {
            "ats_score":0,
            "match_percentage":0,
            "missing_skills":[],
            "detected_skills":[],
            "suggestions":[],
            "error":str(e)
        }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
