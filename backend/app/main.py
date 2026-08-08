from dotenv import load_dotenv

load_dotenv()

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import router as api_router
from app.api.upload import router as upload_router

app = FastAPI(
    title="Resume ATS Score Predictor API",
    description="AI-powered Resume ATS Score Predictor using FastAPI, NLP, Gemini, and ChromaDB.",
    version="1.0.0",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173", 
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(
    api_router,
    prefix="/api",
    tags=["API"],
)

app.include_router(
    upload_router,
    prefix="/api/upload",
    tags=["Upload"],
)

# Root Endpoint
@app.get("/")
async def root():
    return {
        "project": "Resume ATS Score Predictor",
        "version": "1.0.0",
        "status": "Running",
        "documentation": "/docs",
    }

# Health Check
@app.get("/health")
async def health():
    return {
        "status": "healthy",
        "service": "FastAPI",
    }