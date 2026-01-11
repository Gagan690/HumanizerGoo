import google.generativeai as genai
from backend.config import settings
from typing import Optional, Tuple
import re

# Configure Gemini API - matching the working setup from Backend-Demo/app.py
genai.configure(api_key=settings.GEMINI_API_KEY)

class GeminiService:
    def __init__(self):
        # Use gemini-2.5-flash model (matches working Backend-Demo/app.py)
        self.model = genai.GenerativeModel(settings.GEMINI_MODEL)
    
    def _extract_response_text(self, response) -> str:
        """
        Safely extract text from Gemini API response with fallback logic.
        This matches the robust response handling from Backend-Demo/app.py
        """
        if hasattr(response, 'text') and response.text:
            return response.text
        elif hasattr(response, 'candidates') and response.candidates:
            return response.candidates[0].content.parts[0].text
        else:
            raise Exception("Unable to extract response from API.")
    
    def humanize_text(self, text: str) -> str:
        """
        Rewrite AI-generated text to sound natural and human-like.
        Uses improved prompt structure and generation config from working Backend-Demo/app.py
        """
        # Enhanced prompt matching the working implementation with CRITICAL INSTRUCTIONS
        prompt = f"""You are an expert editor. Your task is to rewrite the following text to make it sound more natural, engaging, and human-like. Remove robotic phrasing, improve flow, and keep the original meaning intact.

CRITICAL INSTRUCTIONS:
- Return ONLY the rewritten text
- Do NOT provide multiple options or variations
- Do NOT include explanations, analysis, or commentary
- Do NOT use bullet points, numbered lists, or formatting
- Just provide the single, improved version as plain text

Text to humanize:
{text}

Rewritten text:"""
        
        # Generation config matching the working Backend-Demo/app.py setup
        generation_config = {
            "temperature": 0.7,
            "top_p": 0.8,
            "top_k": 40,
            "max_output_tokens": 2048,
        }
        
        try:
            response = self.model.generate_content(
                prompt,
                generation_config=generation_config
            )
            result = self._extract_response_text(response).strip()
            return result
        except Exception as e:
            raise Exception(f"Error humanizing text: {str(e)}")
    
    def check_grammar(self, text: str) -> str:
        """
        Check and correct grammar, spelling, and punctuation errors.
        Uses generation config and robust response handling from working implementation
        """
        prompt = f"""You are an expert grammar checker. Your task is to check and correct the grammar, spelling, and punctuation errors in the following text.

CRITICAL INSTRUCTIONS:
- Return ONLY the corrected text
- Do NOT provide explanations, analysis, or commentary
- Do NOT use bullet points, numbered lists, or formatting
- If the text is already correct, return it as is
- Just provide the single, corrected version as plain text

Text to check:
{text}

Corrected text:"""
        
        # Generation config matching the working Backend-Demo/app.py setup
        generation_config = {
            "temperature": 0.7,
            "top_p": 0.8,
            "top_k": 40,
            "max_output_tokens": 2048,
        }
        
        try:
            response = self.model.generate_content(
                prompt,
                generation_config=generation_config
            )
            result = self._extract_response_text(response).strip()
            return result
        except Exception as e:
            raise Exception(f"Error checking grammar: {str(e)}")
    
    def paraphrase_text(self, text: str) -> str:
        """
        Paraphrase text while maintaining the original meaning.
        Uses generation config and robust response handling from working implementation
        """
        prompt = f"""You are an expert writer. Your task is to paraphrase the following text while maintaining the original meaning and context. Use different words and sentence structures, but keep the core message the same.

CRITICAL INSTRUCTIONS:
- Return ONLY the paraphrased text
- Do NOT provide explanations, analysis, or commentary
- Do NOT use bullet points, numbered lists, or formatting
- Just provide the single, paraphrased version as plain text

Text to paraphrase:
{text}

Paraphrased text:"""
        
        # Generation config matching the working Backend-Demo/app.py setup
        generation_config = {
            "temperature": 0.7,
            "top_p": 0.8,
            "top_k": 40,
            "max_output_tokens": 2048,
        }
        
        try:
            response = self.model.generate_content(
                prompt,
                generation_config=generation_config
            )
            result = self._extract_response_text(response).strip()
            return result
        except Exception as e:
            raise Exception(f"Error paraphrasing text: {str(e)}")
    
    def detect_ai(self, text: str) -> Tuple[float, str]:
        """
        Detect if text is AI-generated and return a percentage score (0-100) and analysis.
        Returns: (percentage, explanation)
        Uses generation config and robust response handling from working implementation
        """
        prompt = f"""Analyze the following text and determine if it appears to be AI-generated or human-written. 

CRITICAL: Provide your response in this EXACT format:
PERCENTAGE: [number between 0-100]
ANALYSIS: [brief explanation]

Where PERCENTAGE is how likely the text is AI-generated (0 = definitely human, 100 = definitely AI).

Text to analyze:
{text}"""
        
        # Generation config matching the working Backend-Demo/app.py setup
        generation_config = {
            "temperature": 0.7,
            "top_p": 0.8,
            "top_k": 40,
            "max_output_tokens": 2048,
        }
        
        try:
            response = self.model.generate_content(
                prompt,
                generation_config=generation_config
            )
            result = self._extract_response_text(response).strip()
            
            # Extract percentage from response
            percentage_match = re.search(r'PERCENTAGE:\s*(\d+(?:\.\d+)?)', result, re.IGNORECASE)
            if percentage_match:
                percentage = float(percentage_match.group(1))
                # Clamp to 0-100 range
                percentage = max(0, min(100, percentage))
            else:
                # Fallback: try to extract any number in the response
                number_match = re.search(r'(\d+(?:\.\d+)?)', result)
                if number_match:
                    percentage = float(number_match.group(1))
                    percentage = max(0, min(100, percentage))
                else:
                    percentage = 50.0  # Default if parsing fails
            
            # Extract analysis explanation
            analysis_match = re.search(r'ANALYSIS:\s*(.+?)(?:\n|$)', result, re.IGNORECASE | re.DOTALL)
            if analysis_match:
                analysis = analysis_match.group(1).strip()
            else:
                analysis = result.replace(f"PERCENTAGE: {percentage}", "").strip()
            
            return percentage, analysis
            
        except Exception as e:
            raise Exception(f"Error detecting AI: {str(e)}")

# Singleton instance
gemini_service = GeminiService()
