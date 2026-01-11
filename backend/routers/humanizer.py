from fastapi import APIRouter, HTTPException
from backend.models.schemas import TextRequest, TextResponse
from backend.services.gemini_service import gemini_service

router = APIRouter(prefix="/api/v1", tags=["humanizer"])

@router.post("/humanize", response_model=TextResponse)
async def humanize_text(request: TextRequest):
    """
    Humanize AI-generated text to make it sound more natural and human-like.
    """
    try:
        if not request.text.strip():
            raise HTTPException(status_code=400, detail="Text cannot be empty")
        
        result = gemini_service.humanize_text(request.text)
        
        return TextResponse(
            result=result,
            success=True,
            message="Text humanized successfully"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
