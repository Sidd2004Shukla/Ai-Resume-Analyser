# Migration Guide: Flask to FastAPI & React

This document outlines the changes made during the modernization of the AI Resume Analyzer.

## Backend: Flask to FastAPI

### 1. Architectural Changes
- **Framework**: Migrated from Flask to FastAPI for better performance, async support, and automatic documentation.
- **Project Structure**: Organized into `routers`, `services`, and `utils` for better separation of concerns.
- **Pydantic Models**: (Optional but recommended) Used for request/response validation.
- **Dependency Management**: Updated `requirements.txt` with modern versions.

### 2. Route Migration
- `GET /` -> `GET /` in `main.py`
- `POST /` (index with form data) -> `POST /analyze` in `routers/analyze.py`
- Added `GET /health` for monitoring.

### 3. Logic Preservation
- **ATS Engine**: The core logic in `services/analyzer.py` remains identical to the original `resume_checker.py`.
- **OCR Logic**: PDF and Image extraction logic remains unchanged in `utils/ocr.py`.
- **LinkedIn Integration**: Scraper logic remains unchanged in `services/linkedin.py`.

## Frontend: HTML/CSS to React

### 1. Modern Stack
- **Framework**: React with TypeScript for type safety.
- **Build Tool**: Vite for extremely fast development.
- **Styling**: Tailwind CSS for a modern, utility-first UI.
- **Animations**: Framer Motion for smooth transitions.
- **Charts**: Recharts (SVG-based) replaced Chart.js (Canvas-based) for better React integration and styling.

### 2. UI/UX Improvements
- **Dark Mode**: Default dark theme inspired by Vercel and Linear.
- **Glassmorphism**: Modern card designs with blur effects.
- **Responsive**: Fully mobile-responsive layout.
- **UX**: Added drag-and-drop, loading skeletons, and success/error states.

## Run Instructions

### Prerequisites
- Python 3.9+
- Node.js 18+
- Tesseract OCR installed on your system.

### Backend Setup
1. Navigate to `backend/`
2. Install dependencies: `pip install -r requirements.txt`
3. Run the server: `python app/main.py` (or `uvicorn app.main:app --reload`)

### Frontend Setup
1. Navigate to `frontend/`
2. Install dependencies: `npm install`
3. Run development server: `npm run dev`
4. Access the app at `http://localhost:3000`
