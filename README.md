# Modernized AI Resume Analyzer

A high-performance, modern web application to optimize resumes for ATS (Applicant Tracking Systems).

## Features
- **ATS Scoring**: Instant calculation of resume compatibility.
- **Skill Detection**: Automatic extraction of technical skills.
- **Gap Analysis**: Identification of missing keywords based on job descriptions.
- **OCR Support**: Analyze scanned resumes and images.
- **LinkedIn Integration**: Enrich analysis with LinkedIn profile data.
- **Modern UI**: Dark mode, smooth animations, and interactive visualizations.

## Tech Stack
- **Backend**: FastAPI, Python, Pytesseract, pdfplumber.
- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Framer Motion, Recharts.

## Getting Started

### 1. Backend
```bash
cd backend
pip install -r requirements.txt
python -m app.main
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```

## Environment Variables
Create a `.env` file in the `backend/` directory:
```env
BRIGHT_DATA_API_KEY=your_key_here
BRIGHT_DATA_DATASET_ID=gd_l1vsh664197as6562c
```
