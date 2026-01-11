import os
from dotenv import load_dotenv
from pathlib import Path

# Load environment variables from .env file
env_path = Path(__file__).parent / '.env'
load_dotenv(dotenv_path=env_path)

class Settings:
    # API Configuration
    GEMINI_API_KEY: str = os.getenv("GOOGLE_API", "")
    # Updated to use gemini-2.5-flash (matches working Backend-Demo/app.py)
    # Note: gemini-1.5-flash is not available, gemini-2.5-flash works correctly
    GEMINI_MODEL: str = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
    
    # Server Configuration
    BACKEND_PORT: int = int(os.getenv("BACKEND_PORT", "8000"))
    CORS_ORIGINS: list = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
    ENVIRONMENT: str = os.getenv("ENVIRONMENT", "development")
    
    # Request Configuration
    MAX_REQUEST_SIZE: int = int(os.getenv("MAX_REQUEST_SIZE", "50000"))  # characters
    REQUEST_TIMEOUT: int = int(os.getenv("REQUEST_TIMEOUT", "120"))  # seconds

settings = Settings()
