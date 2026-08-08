from abc import ABC, abstractmethod


class BaseLLM(ABC):

    @abstractmethod
    def analyze_resume(self, resume, job_description):
        pass

    @abstractmethod
    def rewrite_resume(self, resume, job_description):
        pass