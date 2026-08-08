from pathlib import Path
import shutil

from fastapi import APIRouter, File, Form, HTTPException, UploadFile

from app.ai.parsers.resume_parser import parse_resume

router = APIRouter()

# Upload directory
UPLOAD_DIR = Path("uploads/resumes")
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

# Supported file formats
ALLOWED_EXTENSIONS = {".pdf", ".docx"}


@router.post("/")
async def upload_resume(
    resume: UploadFile = File(...),
    job_description: str = Form(...),
    llm: str = Form(...),
):
    """
    Upload Resume + Job Description + Selected LLM
    """

    extension = Path(resume.filename).suffix.lower()

    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Only PDF and DOCX files are supported.",
        )

    file_path = UPLOAD_DIR / resume.filename

    try:
        # Save uploaded file
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(resume.file, buffer)

        # Extract resume text
        resume_text = parse_resume(str(file_path))

        return {
            "success": True,
            "message": "Resume uploaded and parsed successfully.",
            "filename": resume.filename,
            "file_type": extension,
            "selected_llm": llm,
            "job_description": job_description,
            "resume_text": resume_text,
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Resume processing failed: {str(error)}",
        )

    finally:
        resume.file.close()