from sqlalchemy import Column, Integer, String, Text, DateTime, Float, ForeignKey, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), index=True)
    email = Column(String(255), unique=True, index=True)
    password_hash = Column(String(255))
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    analysis_history = relationship("AnalysisHistory", back_populates="user")
    reports = relationship("Report", back_populates="user")
    resume_comparisons = relationship("ResumeComparison", back_populates="user")
    linkedin_profiles = relationship("LinkedInProfile", back_populates="user")
    github_profiles = relationship("GitHubProfile", back_populates="user")


class AnalysisHistory(Base):
    __tablename__ = "analysis_history"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    ats_score = Column(Float)
    job_description = Column(Text)
    detected_skills = Column(JSON)
    missing_skills = Column(JSON)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    job_role = Column(String(255), nullable=True)

    user = relationship("User", back_populates="analysis_history")
    reports = relationship("Report", back_populates="analysis")


class Report(Base):
    __tablename__ = "reports"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    analysis_id = Column(Integer, ForeignKey("analysis_history.id"))
    file_name = Column(String(255))
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="reports")
    analysis = relationship("AnalysisHistory", back_populates="reports")


class ResumeComparison(Base):
    __tablename__ = "resume_comparisons"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    before_score = Column(Float)
    after_score = Column(Float)
    added_skills = Column(JSON)
    removed_skills = Column(JSON)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="resume_comparisons")


class LinkedInProfile(Base):
    __tablename__ = "linkedin_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    profile_url = Column(String(255))
    headline = Column(Text)
    skills = Column(JSON)
    experience = Column(JSON)
    projects = Column(JSON)
    completeness = Column(Float)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="linkedin_profiles")


class GitHubProfile(Base):
    __tablename__ = "github_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    username = Column(String(255))
    languages = Column(JSON)
    tech_stack = Column(JSON)
    repositories = Column(JSON)
    contributions = Column(Integer)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="github_profiles")
