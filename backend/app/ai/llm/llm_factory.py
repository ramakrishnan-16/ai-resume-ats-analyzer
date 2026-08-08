from app.ai.llm.gemini_llm import GeminiLLM


class LLMFactory:

    # Factory for Gemini LLM.
    @staticmethod
    def create():
        return GeminiLLM()