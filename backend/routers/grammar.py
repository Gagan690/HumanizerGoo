from fastapi import APIRouter, HTTPException
from backend.models.schemas import TextRequest, TextResponse
from backend.services.gemini_service import gemini_service

router = APIRouter(prefix="/api/v1", tags=["grammar"])

@router.post("/grammar", response_model=TextResponse)
async def check_grammar(request: TextRequest):
    """
    Check and correct grammar, spelling, and punctuation errors.
    """
    try:
        if not request.text.strip():
            raise HTTPException(status_code=400, detail="Text cannot be empty")
        
        result = gemini_service.check_grammar(request.text)
        
        return TextResponse(
            result=result,
            success=True,
            message="Grammar check completed successfully"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
