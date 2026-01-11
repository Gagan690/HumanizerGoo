from pydantic import BaseModel, Field
from typing import Optional

class TextRequest(BaseModel):
    text: str = Field(..., description="Input text to process", min_length=1, max_length=50000)
    options: Optional[dict] = Field(default=None, description="Additional options for processing")

class TextResponse(BaseModel):
    result: str = Field(..., description="Processed text result")
    success: bool = Field(True, description="Whether the request was successful")
    message: Optional[str] = Field(None, description="Optional message or error description")

class AIDetectorRequest(BaseModel):
    text: str = Field(..., description="Text to analyze for AI detection", min_length=1, max_length=50000)

class AIDetectorResponse(BaseModel):
    percentage: float = Field(..., description="AI detection percentage (0-100)", ge=0, le=100)
    result: str = Field(..., description="Analysis result or explanation")
    success: bool = Field(True, description="Whether the request was successful")
    message: Optional[str] = Field(None, description="Optional message or error description")
