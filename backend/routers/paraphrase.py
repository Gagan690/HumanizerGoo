from fastapi import APIRouter, HTTPException
from backend.models.schemas import TextRequest, TextResponse
from backend.services.gemini_service import gemini_service

router = APIRouter(prefix="/api/v1", tags=["paraphrase"])

@router.post("/paraphrase", response_model=TextResponse)
async def paraphrase_text(request: TextRequest):
    """
    Paraphrase text while maintaining the original meaning.
    """
    try:
        if not request.text.strip():
            raise HTTPException(status_code=400, detail="Text cannot be empty")
        
        result = gemini_service.paraphrase_text(request.text)
        
        return TextResponse(
            result=result,
            success=True,
            message="Text paraphrased successfully"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
