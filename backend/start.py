#!/usr/bin/env python3
"""
Simple startup script for the FastAPI backend server.
Run this script from the project root directory: python backend/start.py
"""

import sys
import os
from pathlib import Path

# Add project root to Python path
project_root = Path(__file__).parent.parent
sys.path.insert(0, str(project_root))

import uvicorn
from backend.config import settings

if __name__ == "__main__":
    uvicorn.run(
        "backend.main:app",
        host="0.0.0.0",
        port=settings.BACKEND_PORT,
        # reload=settings.ENVIRONMENT == "development"
        reload=False
    )
