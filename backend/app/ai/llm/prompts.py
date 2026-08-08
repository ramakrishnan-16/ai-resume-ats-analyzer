# Centralized prompt templates for Gemini.

class PromptTemplates:

    @staticmethod
    def resume_analysis(
        resume: str,
        job_description: str,
    ) -> str:

        return f"""
You are an expert ATS Resume Analyzer and Technical Recruiter.

Analyze the resume against the job description.

Evaluate:

- ATS compatibility
- Skills match
- Keywords match
- Experience relevance
- Education relevance
- Projects relevance
- Resume formatting

Return ONLY valid JSON.

Do NOT use markdown.
Do NOT use triple backticks.
Do NOT explain anything.

Return exactly in this format:

{{
    "ats_score": 0,
    "summary": "",
    "matched_skills": [],
    "missing_skills": [],
    "matched_keywords": [],
    "missing_keywords": [],
    "strengths": [],
    "weaknesses": [],
    "experience_feedback": "",
    "education_feedback": "",
    "projects_feedback": "",
    "formatting_feedback": "",
    "suggestions": []
}}

Resume:

{resume}

Job Description:

{job_description}
"""

    @staticmethod
    def resume_rewrite(
        resume: str,
        job_description: str,
    ) -> str:

        return f"""
You are an expert ATS Resume Writer.

Rewrite the resume to maximize ATS score.

Rules:

- Never invent experience.
- Never invent companies.
- Never invent projects.
- Never invent certifications.
- Never invent skills that are not supported by the resume.
- Keep all dates truthful.
- Improve wording and grammar.
- Improve bullet points.
- Improve the professional summary.
- Reorganize sections if needed.
- Naturally include important keywords from the Job Description.
- Produce a modern ATS-friendly resume.

Return ONLY the rewritten resume.

Do NOT use markdown.
Do NOT use triple backticks.
Do NOT explain your changes.

Resume:

{resume}

Job Description:

{job_description}
"""

    @staticmethod
    def improvement_suggestions(
        resume: str,
        job_description: str,
    ) -> str:

        return f"""
You are an ATS Resume Expert.

Provide concise improvement suggestions.

Return ONLY valid JSON.

Do NOT use markdown.

Return exactly:

{{
    "suggestions": []
}}

Resume:

{resume}

Job Description:

{job_description}
"""