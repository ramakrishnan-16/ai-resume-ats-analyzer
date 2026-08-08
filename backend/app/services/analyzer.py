import json

from app.ai.parsers.resume_parser import parse_resume
from app.ai.parsers.jd_parser import parse_job_description
from app.ai.preprocessing.cleaner import clean_text
from app.ai.llm.llm_factory import LLMFactory

class ResumeAnalyzer:
    """
    Main Resume Analysis Service
    """

    def __init__(self):
        self.llm = LLMFactory.create()

    def analyze(
        self,
        resume_path: str,
        job_description: str,
    ):
        """
        Analyze a resume against a job description.
        """

        # Parse Resume
        resume = parse_resume(resume_path)

        # Parse Job Description
        jd = parse_job_description(job_description)

        # Clean Text
        resume_text = clean_text(
            resume["raw_text"]
        )

        jd_text = clean_text(
            jd["raw_text"]
        )

        # AI Analysis
        analysis_response = self.llm.analyze_resume(
            resume_text,
            jd_text,
        )

        try:
            analysis = json.loads(
                analysis_response
            )

        except Exception:

            raise ValueError(
                f"LLM returned invalid JSON:\n\n{analysis_response}"
            )

        # Resume Rewrite
        rewritten_resume = self.llm.rewrite_resume(
            resume_text,
            jd_text,
        )

        # Return
        return {
            "analysis": analysis,
            "rewritten_resume": rewritten_resume,
        }