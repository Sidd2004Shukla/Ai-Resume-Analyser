import traceback
from .ai_service import generate_enhanced_suggestions, analyze_role_fit


def analyze_resume(resume, job_desc, pdl_data=None):
    try:
        return _analyze_logic(resume, job_desc, pdl_data)
    except Exception as e:
        error_msg = f"Error in analyze_resume: {str(e)}\n{traceback.format_exc()}"
        print(f"--- LOGIC ERROR ---\n{error_msg}")
        return {
            "ats_score": 0,
            "match_percentage": 0,
            "missing_skills": [],
            "detected_skills": [],
            "suggestions": [],
            "section_scores": {
                "skills": 0, "projects": 0, "experience": 0, "education": 0, "keywords": 0
            },
            "role_fit": {},
            "linkedin_profile": None,
            "linkedin_skills": [],
            "linkedin_error": str(e)
        }


def _analyze_logic(resume, job_desc, pdl_data=None):
    resume = resume.lower() if resume else ""
    job_desc = job_desc.lower() if job_desc else ""

    skills_db = [
        "python", "machine learning", "sql", "tensorflow", "pandas",
        "numpy", "java", "c++", "aws", "docker", "kubernetes"
    ]

    resume_skills = [skill for skill in skills_db if skill in resume]
    job_skills = [skill for skill in skills_db if skill in job_desc]

    # -------- BRIGHT DATA PROCESSING --------
    linkedin_skills = []
    linkedin_profile = None
    linkedin_suggestions = []
    linkedin_error = None

    if pdl_data:
        if isinstance(pdl_data, list) and len(pdl_data) > 0:
            data = pdl_data[0]
        elif isinstance(pdl_data, dict):
            if "error" in pdl_data:
                linkedin_error = pdl_data["error"]
                data = None
            else:
                data = pdl_data
        else:
            data = None

        if data and isinstance(data, dict):
            linkedin_profile = {
                "name": data.get("name") or f"{data.get('first_name', '')} {data.get('last_name', '')}".strip(),
                "headline": data.get("headline"),
                "title": data.get("current_company_position") or (
                    data.get("experience", [{}])[0].get("title") if data.get("experience") else None),
                "company": data.get("current_company_name") or (
                    data.get("experience", [{}])[0].get("company") if data.get("experience") else None),
                "location": data.get("location") or data.get("city")
            }

            raw_li_skills = data.get("skills", [])
            if raw_li_skills and isinstance(raw_li_skills, list) and len(raw_li_skills) > 0:
                if isinstance(raw_li_skills[0], dict):
                    raw_li_skills = [s.get("name") for s in raw_li_skills if isinstance(s, dict) and s.get("name")]

            experience = data.get("experience", [])
            if isinstance(experience, list):
                for exp in experience:
                    if not isinstance(exp, dict):
                        continue
                    desc = exp.get("description", "")
                    title = exp.get("title", "")
                    if desc:
                        for s in skills_db:
                            if s in desc.lower():
                                raw_li_skills.append(s)
                    if title:
                        for s in skills_db:
                            if s in title.lower():
                                raw_li_skills.append(s)

            education = data.get("education", [])
            if isinstance(education, list):
                for edu in education:
                    if not isinstance(edu, dict):
                        continue
                    field = edu.get("field_of_study") or edu.get("degree")
                    if field:
                        for s in skills_db:
                            if s in field.lower():
                                raw_li_skills.append(s)

            linkedin_skills = sorted(
                list(set([s.lower() for s in raw_li_skills if s and isinstance(s, str) and s.lower() in skills_db])))

            if not data.get("headline"):
                linkedin_suggestions.append("Improve your LinkedIn headline to be more descriptive.")
            if not data.get("about") and not data.get("summary"):
                linkedin_suggestions.append("Add an 'About' section to your LinkedIn profile.")

            skills_list = data.get("skills", [])
            if isinstance(skills_list, list) and len(skills_list) < 5:
                linkedin_suggestions.append("Add more skills to your LinkedIn profile.")

            if not experience:
                linkedin_suggestions.append("Add work history to your LinkedIn profile.")

    merged_skills = sorted(list(set(resume_skills + linkedin_skills)))
    matched = [skill for skill in job_skills if skill in merged_skills]
    missing = [skill for skill in job_skills if skill not in merged_skills]

    if len(job_skills) > 0:
        match_score = int((len(matched) / len(job_skills)) * 100)
    else:
        match_score = 0

    unique_li_skills = [s for s in linkedin_skills if s not in resume_skills]
    linkedin_bonus = min(len(unique_li_skills) * 5, 20)
    resume_score = min((len(resume_skills) * 10) + linkedin_bonus, 100)

    # -------- ENHANCED SECTION-WISE SCORING (NEW!) --------
    section_scores = {
        "skills": min(len(matched) * 15, 100),
        "projects": 70 + (1 if "project" in resume else 0) * 20,
        "experience": 65 + (1 if "experience" in resume else 0) * 25,
        "education": 80 + (1 if "bachelor" in resume or "master" in resume else 0) * 15,
        "keywords": match_score
    }

    # -------- ENHANCED AI SUGGESTIONS --------
    detailed_suggestions = generate_enhanced_suggestions(missing, resume, job_desc)
    role_fit = analyze_role_fit(resume, job_desc)

    return {
        "ats_score": resume_score,
        "match_percentage": match_score,
        "missing_skills": missing,
        "detected_skills": merged_skills,
        "suggestions": detailed_suggestions,
        "section_scores": section_scores,
        "role_fit": role_fit,
        "linkedin_profile": linkedin_profile,
        "linkedin_skills": linkedin_skills,
        "linkedin_error": linkedin_error
    }
