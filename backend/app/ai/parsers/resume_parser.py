from pathlib import Path

from app.ai.parsers.pdf_parser import extract_pdf_text
from app.ai.parsers.docx_parser import extract_docx_text

def parse_resume(file_path: str) -> dict:

    """
    Parse resume and return structured data.
    """

    extension = Path(file_path).suffix.lower()

    if extension == ".pdf":
        resume_text = extract_pdf_text(file_path)

    elif extension == ".docx":
        resume_text = extract_docx_text(file_path)

    else:
        raise ValueError(
            f"Unsupported resume format: {extension}"
        )

    if not resume_text.strip():
        raise ValueError(
            "No text could be extracted from the uploaded resume."
        )

    return {
        "raw_text": resume_text,
        "skills": [],
        "education": [],
        "experience": [],
    }