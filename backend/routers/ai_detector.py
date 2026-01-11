from fastapi import APIRouter, HTTPException
from backend.models.schemas import AIDetectorRequest, AIDetectorResponse
from backend.services.gemini_service import gemini_service

router = APIRouter(prefix="/api/v1", tags=["ai-detector"])

@router.post("/detect-ai", response_model=AIDetectorResponse)
async def detect_ai_content(request: AIDetectorRequest):
    """
    Detect if text is AI-generated and return a percentage score (0-100).
    """
    try:
        if not request.text.strip():
            raise HTTPException(status_code=400, detail="Text cannot be empty")
        
        percentage, analysis = gemini_service.detect_ai(request.text)
        
        return AIDetectorResponse(
            percentage=percentage,
            result=analysis,
            success=True,
            message="AI detection completed successfully"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
