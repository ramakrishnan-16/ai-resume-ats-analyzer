from pathlib import Path
from tempfile import NamedTemporaryFile

from fastapi import APIRouter, File, Form, HTTPException, UploadFile

from app.services.analyzer import ResumeAnalyzer

router = APIRouter()

analyzer = ResumeAnalyzer()

@router.get("/")
async def api_home():
    return {
        "message": "Resume ATS Score Predictor API"
    }

@router.post("/analyze")
async def analyze_resume(
    resume: UploadFile = File(...),
    job_description: str = Form(...),
):
    """
    Analyze Resume against Job Description.
    """

    allowed_extensions = {
        ".pdf",
        ".doc",
        ".docx",
    }

    extension = Path(resume.filename).suffix.lower()

    if extension not in allowed_extensions:
        raise HTTPException(
            status_code=400,
            detail="Only PDF, DOC and DOCX files are supported.",
        )

    with NamedTemporaryFile(
        delete=False,
        suffix=extension,
    ) as temp_file:

        temp_file.write(await resume.read())
        temp_resume_path = temp_file.name

    try:

        result = analyzer.analyze(
            resume_path=temp_resume_path,
            job_description=job_description,
        )

        return result

    except Exception as e:

        import traceback
        traceback.print_exc()

        raise HTTPException(
            status_code=500,
            detail=str(e),
        )

    finally:

        Path(temp_resume_path).unlink(
            missing_ok=True
        )