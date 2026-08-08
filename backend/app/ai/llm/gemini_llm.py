import os

from google import genai

from app.ai.llm.base_llm import BaseLLM
from app.ai.llm.prompts import PromptTemplates

class GeminiLLM(BaseLLM):
    
    # Google Gemini LLM Provider
    def __init__(self):

        api_key = os.getenv("GEMINI_API_KEY")

        if not api_key:
            raise ValueError(
                "GEMINI_API_KEY not found in .env"
            )

        self.client = genai.Client(
            api_key=api_key
        )

        self.model = os.getenv(
            "GEMINI_MODEL",
            "gemini-2.5-flash",
        )

    def generate(self, prompt: str) -> str:

        # Generate response from Gemini.
        response = self.client.models.generate_content(
            model=self.model,
            contents=prompt,
        )

        return response.text.strip()

    def analyze_resume(
        self,
        resume: str,
        job_description: str,
    ) -> str:
     
        # Generate ATS analysis.
        prompt = PromptTemplates.resume_analysis(
            resume,
            job_description,
        )

        return self.generate(prompt)

    def rewrite_resume(
        self,
        resume: str,
        job_description: str,
    ) -> str:
        
        # Generate ATS optimized resume.
        prompt = PromptTemplates.resume_rewrite(
            resume,
            job_description,
        )

        return self.generate(prompt)