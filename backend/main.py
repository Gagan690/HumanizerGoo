from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.config import settings
from backend.routers import humanizer, grammar, paraphrase, ai_detector
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

# Create FastAPI app
app = FastAPI(
    title="Text Humanizer API",
    description="API for text humanization, grammar checking, paraphrasing, and AI detection",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(humanizer.router)
app.include_router(grammar.router)
app.include_router(paraphrase.router)
app.include_router(ai_detector.router)

# Health check endpoint
@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "Text Humanizer API",
        "version": "1.0.0"
    }

# Root endpoint
@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Text Humanizer API",
        "docs": "/docs",
        "health": "/api/health"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "backend.main:app",
        host="0.0.0.0",
        port=settings.BACKEND_PORT,
        # reload=settings.ENVIRONMENT == "development"
        reload=False
    )
