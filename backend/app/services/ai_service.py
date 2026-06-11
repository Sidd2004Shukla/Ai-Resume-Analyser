import os
import json
from dotenv import load_dotenv
from openai import OpenAI
from typing import List, Dict, Any

load_dotenv()

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY", ""))


def generate_cover_letter(resume_text: str, job_description: str, company_name: str) -> str:
    prompt = f"""
    You are an expert career coach and professional resume writer. Generate a compelling, personalized cover letter.

    RESUME:
    {resume_text}

    JOB DESCRIPTION:
    {job_description}

    COMPANY NAME: {company_name}

    Write a professional cover letter that:
    1. Opens with enthusiasm and a hook
    2. Connects specific achievements from the resume to the job requirements
    3. Shows genuine interest in the company
    4. Ends with a strong call to action
    """

    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You are a professional cover letter writer."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
            max_tokens=1000
        )
        return response.choices[0].message.content.strip()
    except Exception as e:
        return f"Error generating cover letter: {str(e)}"


def generate_interview_questions(resume_text: str, job_description: str, job_role: str) -> List[Dict[str, str]]:
    prompt = f"""
    Generate 8-10 interview questions tailored for a {job_role} candidate.

    RESUME:
    {resume_text}

    JOB DESCRIPTION:
    {job_description}

    Return a JSON array with "question" and "difficulty" (easy/medium/hard).
    """

    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "Output only valid JSON, no other text."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
            response_format={"type": "json_object"}
        )
        data = json.loads(response.choices[0].message.content)
        return data.get("questions", [])
    except Exception as e:
        return [{"question": f"Error generating questions: {str(e)}", "difficulty": "hard"}]


def generate_enhanced_suggestions(missing_skills: List[str], resume_text: str, job_desc: str) -> List[Dict[str, str]]:
    suggestions = []
    for skill in missing_skills[:5]:
        suggestions.append({
            "issue": f"Missing key skill: {skill}",
            "reason": f"Recruiters actively scan for {skill} because it's explicitly mentioned in the job description.",
            "recommended_action": f"Add a specific project demonstrating {skill} usage. Include metrics if possible.",
            "expected_benefit": "Increases ATS score by ~10% and shows practical experience to hiring managers."
        })

    prompt = f"""
    Generate 3-4 additional actionable resume improvement suggestions.

    RESUME:
    {resume_text}

    JOB DESCRIPTION:
    {job_desc}

    Format each suggestion as JSON with: "issue", "reason", "recommended_action", "expected_benefit".
    """

    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You are a career advisor. Output valid JSON array of suggestions."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
            response_format={"type": "json_object"}
        )
        data = json.loads(response.choices[0].message.content)
        ai_suggestions = data.get("suggestions", [])
        suggestions.extend(ai_suggestions)
    except:
        pass

    return suggestions


def analyze_role_fit(resume_text: str, job_desc: str) -> Dict[str, int]:
    roles = {
        "Backend Developer": 0,
        "Frontend Developer": 0,
        "Full Stack Developer": 0,
        "AI Engineer": 0,
        "Data Engineer": 0,
        "DevOps Engineer": 0,
        "Product Manager": 0
    }

    keywords = {
        "Backend Developer": ["python", "java", "node", "api", "sql", "database"],
        "Frontend Developer": ["react", "vue", "angular", "javascript", "css", "html"],
        "Full Stack Developer": ["full stack", "fullstack", "react", "python", "api"],
        "AI Engineer": ["machine learning", "ml", "tensorflow", "pytorch", "ai", "nlp"],
        "Data Engineer": ["etl", "spark", "kafka", "data pipeline", "data warehouse"],
        "DevOps Engineer": ["docker", "kubernetes", "aws", "azure", "ci/cd", "terraform"],
        "Product Manager": ["product", "roadmap", "strategy", "agile", "scrum"]
    }

    resume_lower = resume_text.lower()
    for role, words in keywords.items():
        count = sum(1 for word in words if word in resume_lower)
        roles[role] = min(50 + count * 10, 95)

    return roles
