---
name: Python FastAPI Backend with Google Gemini
overview: Create a Python FastAPI backend server that integrates with Google Gemini API to power the text humanizer, grammar checker, paraphrase, and AI detector features. The backend will expose REST API endpoints that the Next.js frontend can call.
todos:
  - id: setup_backend_structure
    content: Create backend directory structure with FastAPI app, routers, services, and models folders
    status: pending
  - id: setup_dependencies
    content: Create requirements.txt with FastAPI, OpenAI, Pydantic, and other dependencies
    status: pending
  - id: create_config
    content: Create config.py and .env.example for environment variable management
    status: pending
  - id: create_schemas
    content: Create Pydantic models in models/schemas.py for request/response validation
    status: pending
  - id: create_gemini_service
    content: Create Gemini service wrapper in services/gemini_service.py with methods for each feature (humanize, grammar, paraphrase, detect-ai)
    status: pending
  - id: create_routers
    content: Create API route handlers in routers/ for humanize, grammar, paraphrase, and detect-ai endpoints
    status: pending
  - id: setup_main_app
    content: Create main.py with FastAPI app, CORS middleware, and route registration
    status: pending
  - id: create_api_utils
    content: Create frontend API utility functions in app/lib/api.ts for calling backend
    status: pending
  - id: integrate_frontend
    content: Update frontend pages (humanizer, grammar, paraphrase, ai-detector) to use the new API endpoints
    status: pending
  - id: add_error_handling
    content: Add comprehensive error handling and loading states in frontend components
    status: pending
---

# Python FastAPI Backend with Google Gemini Integration

## Overview

Create a Python FastAPI backend server to handle all AI-powered text processing features. The backend will integrate with Google Gemini API for text generation tasks and provide REST API endpoints that the Next.js frontend can consume.

## Architecture

```mermaid
graph LR
    A[Next.js Frontend] --> B[FastAPI Backend]
    B --> C[Google Gemini API]
    B --> D[(Future: Database)]
```

## Why Google Gemini?

- **Free Tier**: Generous free tier with 60 requests per minute
- **Cost-Effective**: Competitive pricing compared to other AI APIs
- **High Quality**: State-of-the-art text generation capabilities
- **Multimodal**: Supports text, images, and more (future extensibility)
- **Easy Integration**: Simple REST API and Python SDK

## Implementation Details

### 1. Backend Structure

Create a new `backend/` directory with the following structure:

- `backend/main.py` - FastAPI application entry point
- `backend/routers/` - API route handlers
- `humanizer.py` - Text humanization endpoint
- `grammar.py` - Grammar checking endpoint
- `paraphrase.py` - Paraphrasing endpoint
- `ai_detector.py` - AI detection endpoint
- `backend/services/` - Business logic
- `gemini_service.py` - Google Gemini API client wrapper
- `backend/models/` - Pydantic models for request/response validation
- `schemas.py` - API request/response schemas
- `backend/config.py` - Configuration management (API keys, settings)
- `requirements.txt` - Python dependencies
- `.env.example` - Environment variables template

### 2. API Endpoints

All endpoints will follow RESTful conventions:

- `POST /api/v1/humanize` - Humanize AI-generated text
- `POST /api/v1/grammar` - Check and correct grammar
- `POST /api/v1/paraphrase` - Paraphrase text
- `POST /api/v1/detect-ai` - Detect AI-generated content
- `GET /api/health` - Health check endpoint

### 3. Google Gemini Integration

**Getting Started with Gemini**:

1. Get API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Install `google-generativeai` Python package
3. Initialize Gemini client with API key

**Humanizer**: Use Gemini Pro model with custom prompts to rewrite AI-generated text into natural, human-like content. Example prompt: "Rewrite the following text to sound natural and human-written, avoiding robotic or AI-like patterns..."**Grammar**: Use Gemini Pro for grammar checking and correction. The model can identify errors and provide corrected versions. Alternative: LanguageTool (free, open-source) for grammar checking if you want to reduce API costs.**Paraphrase**: Use Gemini Pro with paraphrasing prompts. Example: "Paraphrase the following text while maintaining the original meaning and context..."**AI Detector**: Use Gemini Pro to analyze writing patterns and detect AI-generated content. Prompt: "Analyze the following text and determine if it appears to be AI-generated or human-written. Provide a percentage confidence score and explain the reasoning..."**Gemini Model Selection**:

- `gemini-pro` - Best for text generation tasks (recommended)
- `gemini-pro-vision` - If you need image support in the future
- Use streaming for better user experience with longer responses

### 4. Request/Response Models

Use Pydantic models for type safety:

```python
class TextRequest(BaseModel):
    text: str
    options: Optional[dict] = None

class TextResponse(BaseModel):
    result: str
    success: bool
    message: Optional[str] = None
```

### 5. CORS Configuration

Configure CORS middleware to allow requests from the Next.js frontend (typically `http://localhost:3000` in development).

### 6. Environment Variables

- `GEMINI_API_KEY` - Google Gemini API key (get from [Google AI Studio](https://makersuite.google.com/app/apikey))
- `GEMINI_MODEL` - Gemini model to use (default: `gemini-pro`)
- `BACKEND_PORT` - Backend server port (default: 8000)
- `CORS_ORIGINS` - Allowed frontend origins (e.g., `http://localhost:3000`)
- `ENVIRONMENT` - Development/production mode

### 7. Error Handling

Implement comprehensive error handling:

- Invalid API keys
- Rate limiting
- Google Gemini API errors (quota exceeded, invalid API key, etc.)
- Input validation errors
- Network timeouts

### 8. Frontend Integration

Update Next.js pages to call the FastAPI backend:

- Create API utility functions in `app/lib/api.ts`
- Update each feature page to handle API calls
- Add loading states and error handling in UI

## Technology Stack

- **FastAPI** - Modern Python web framework with automatic API docs
- **google-generativeai** - Official Google Gemini Python SDK
- **Pydantic** - Data validation
- **python-dotenv** - Environment variable management
- **uvicorn** - ASGI server
- **httpx** - Async HTTP client (for optional third-party APIs like LanguageTool)

## Google Gemini API Setup Guide

1. **Get API Key**:

- Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
- Sign in with your Google account
- Click "Create API Key"
- Copy the API key (starts with `AIza...`)

2. **Install Python SDK**:
   ```bash
            pip install google-generativeai
   ```

3. **Basic Usage Example**:
   ```python
            import google.generativeai as genai
            
            genai.configure(api_key="YOUR_API_KEY")
            model = genai.GenerativeModel('gemini-pro')
            response = model.generate_content("Your prompt here")
            print(response.text)
   ```

4. **Rate Limits** (Free Tier):

- 60 requests per minute
- 1,500 requests per day
- Consider implementing rate limiting middleware

5. **Safety Settings**:

- Gemini has built-in safety filters
- Can be customized per request if needed
- Default settings work well for most text processing tasks

## Security Considerations

- Store API keys in environment variables (never commit)
- Implement rate limiting per user/IP
- Validate and sanitize all user input
- Add request size limits
- Use HTTPS in production

## Testing

- Add basic health check endpoint testing
- Unit tests for Gemini service wrapper
- Integration tests for API endpoints

## Future Enhancements

- User authentication integration (Clerk webhooks/JWT)