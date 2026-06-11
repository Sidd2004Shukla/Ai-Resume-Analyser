from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional
import pdfplumber
import pytesseract
from PIL import Image
import io
from app.services.analyzer import analyze_resume

app = FastAPI(title="AI Resume Analyzer API", version="2.0")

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
    text = pytesseract.image_to_string(image)
    return text

@app.get("/")
def root():
    return {"message": "AI Resume Analyzer API is running"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.post("/analyze")
async def analyze(
    resume_file: Optional[UploadFile] = File(None),
    job_description: str = Form(""),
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
            return {"error": str(e)}
            
    result = analyze_resume(resume_text, job_description, None)
    return result
