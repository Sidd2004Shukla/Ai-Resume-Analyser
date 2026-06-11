from pydantic import BaseModel, EmailStr, ConfigDict
from typing import Optional, List, Dict, Any
from datetime import datetime


# ================ AUTH SCHEMAS ================
class UserCreate(BaseModel):
    email: EmailStr
    password: str
    name: Optional[str] = None


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    email: EmailStr
    name: Optional[str] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    user_id: Optional[int] = None


# ================ ANALYSIS SCHEMAS ================
class AnalysisRequest(BaseModel):
    job_description: str
    linkedin_url: Optional[str] = None


class AnalysisResult(BaseModel):
    resume_score: int
    match_score: int
    skills: List[str]
    missing: List[str]
    linkedin_profile: Optional[Dict[str, Any]] = None
    linkedin_skills: Optional[List[str]] = None
    linkedin_suggestions: Optional[List[str]] = None
    linkedin_error: Optional[str] = None


class SectionScore(BaseModel):
    skills: int
    experience: int
    education: int
    keywords: int
    overall: int


class RoleFitScore(BaseModel):
    role: str
    score: int
    explanation: str


class EnhancedAnalysis(AnalysisResult):
    section_scores: SectionScore
    role_fit: List[RoleFitScore]
    suggestions: List[str]


# ================ HISTORY SCHEMAS ================
class HistoryEntryResponse(BaseModel):
    id: int
    resume_score: int
    match_score: int
    job_description: Optional[str] = None
    created_at: datetime
    skills: List[str]

    model_config = ConfigDict(from_attributes=True)


# ================ ADVANCED FEATURES SCHEMAS ================
class CoverLetterRequest(BaseModel):
    job_description: str
    resume_text: str
    company_name: Optional[str] = None


class CoverLetterResponse(BaseModel):
    cover_letter: str


class InterviewQuestionsRequest(BaseModel):
    job_description: str
    resume_text: str


class InterviewQuestion(BaseModel):
    question: str
    tips: List[str]


class InterviewQuestionsResponse(BaseModel):
    questions: List[InterviewQuestion]
