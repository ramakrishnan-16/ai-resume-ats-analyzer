import re

def parse_job_description(job_description: str) -> dict:

    """
    Parse and normalize a Job Description.

    Responsibilities:
    - Validate input
    - Normalize whitespace
    - Extract job title (first non-empty line)

    NOTE:
    Skills, experience, education, certifications,
    and keywords will be extracted later by the NLP pipeline.
    """

    if not job_description:
        raise ValueError("Job Description cannot be empty.")

    # Remove extra spaces and blank lines
    text = re.sub(r"\r\n?", "\n", job_description)
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{2,}", "\n", text)
    text = text.strip()

    if not text:
        raise ValueError("Job Description cannot be empty.")

    lines = [
        line.strip()
        for line in text.split("\n")
        if line.strip()
    ]

    job_title = lines[0] if lines else "Unknown"

    return {
        "job_title": job_title,
        "raw_text": text,
        "line_count": len(lines),
        "character_count": len(text),
    }