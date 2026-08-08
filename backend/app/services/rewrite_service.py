from app.ai.llm.llm_factory import LLMFactory

class ResumeRewriteService:
    """
    Service for rewriting resumes using Gemini.
    """

    def __init__(self):

        self.llm = LLMFactory.create()

    def rewrite(
        self,
        resume_text: str,
        job_description: str,
    ) -> dict:
        """
        Rewrite a resume for ATS optimization.

        Parameters
        ----------
        resume_text : str
            Resume text.

        job_description : str
            Target Job Description.

        Returns
        -------
        dict
        """

        rewritten_resume = self.llm.rewrite_resume(
            resume=resume_text,
            job_description=job_description,
        )

        return {

            "success": True,

            "message": "Resume rewritten successfully.",

            "rewritten_resume": rewritten_resume,

        }