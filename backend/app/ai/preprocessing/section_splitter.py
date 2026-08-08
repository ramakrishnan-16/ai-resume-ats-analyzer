import re

SECTION_PATTERNS = {
    "summary": [
        "summary",
        "professional summary",
        "profile",
        "objective",
        "career objective",
    ],

    "skills": [
        "skills",
        "technical skills",
        "core skills",
        "key skills",
        "competencies",
    ],

    "experience": [
        "experience",
        "work experience",
        "professional experience",
        "employment history",
    ],

    "projects": [
        "projects",
        "academic projects",
        "personal projects",
        "project experience",
    ],

    "education": [
        "education",
        "academic background",
        "qualifications",
    ],

    "certifications": [
        "certifications",
        "certificates",
        "licenses",
    ],

    "achievements": [
        "achievements",
        "awards",
        "honors",
    ],

    "languages": [
        "languages",
    ],

    "publications": [
        "publications",
    ],

    "interests": [
        "interests",
        "hobbies",
    ],
}


def split_resume_sections(text: str) -> dict:
    """
    Split resume text into logical sections.

    Returns:
        {
            "summary": "...",
            "skills": "...",
            ...
        }
    """

    sections = {}

    current_section = "general"

    sections[current_section] = []

    lines = text.splitlines()

    for line in lines:

        clean_line = line.strip()

        if not clean_line:
            continue

        found = False

        for section, headers in SECTION_PATTERNS.items():

            if clean_line.lower() in headers:

                current_section = section

                sections.setdefault(current_section, [])

                found = True

                break

        if not found:
            sections.setdefault(current_section, []).append(clean_line)

    return {
        key: "\n".join(value).strip()
        for key, value in sections.items()
    }