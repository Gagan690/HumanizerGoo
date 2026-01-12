import streamlit as st
import google.generativeai as genai

# --- PAGE CONFIGURATION ---
st.set_page_config(
    page_title="HumanizerGoo",
    page_icon="✨",
    layout="centered"
)

# --- API SETUP ---
# ⚠️ IMPORTANT: Get your API key from https://aistudio.google.com/apikey ⚠️
# The API key should start with "AIza" and be about 39 characters long
# DO NOT use Google Cloud Console API keys - use Google AI Studio instead!

import os

# Option 1: Use Streamlit secrets (recommended)
# Create a .streamlit/secrets.toml file and add: api_key = "your-key-here"
try:
    API_KEY = st.secrets["api_key"]
except:
    # Option 2: Use environment variable
    # Set GEMINI_API_KEY environment variable
    API_KEY = os.getenv("GEMINI_API_KEY", "")

def get_humanized_text(input_text):
    """Function to call Google Gemini API"""
    if not API_KEY or API_KEY == "YOUR_GOOGLE_GEMINI_API_KEY_HERE":
        return "Error: Please enter a valid API Key. Get it from https://aistudio.google.com/apikey"
    
    # Validate API key format (should start with "AIza")
    if not API_KEY.startswith("AIza"):
        return "Error: Invalid API key format. Gemini API keys should start with 'AIza'. Get your key from https://aistudio.google.com/apikey"
    
    try:
        genai.configure(api_key=API_KEY)
        # Using a valid Gemini model name
        model = genai.GenerativeModel('gemini-2.5-flash')
        
        # Prompt engineering to "humanize" the text
        prompt = f"""You are an expert editor. Your task is to rewrite the following text to make it sound more natural, engaging, and human-like. Remove robotic phrasing, improve flow, and keep the original meaning intact.

CRITICAL INSTRUCTIONS:
- Return ONLY the rewritten text
- Do NOT provide multiple options or variations
- Do NOT include explanations, analysis, or commentary
- Do NOT use bullet points, numbered lists, or formatting
- Just provide the single, improved version as plain text

Text to humanize:
{input_text}

Rewritten text:"""
        
        # Configure generation settings for a single, direct response
        generation_config = {
            "temperature": 0.7,
            "top_p": 0.8,
            "top_k": 40,
            "max_output_tokens": 2048,
        }
        
        response = model.generate_content(
            prompt,
            generation_config=generation_config
        )
        
        # Safely access the response text
        if hasattr(response, 'text') and response.text:
            return response.text
        elif hasattr(response, 'candidates') and response.candidates:
            return response.candidates[0].content.parts[0].text
        else:
            return "Error: Unable to extract response from API."
    except Exception as e:
        return f"Error: {str(e)}"

# --- USER INTERFACE ---

# Custom simplified CSS for a clean look
st.markdown("""
<style>
    .stTextArea textarea {font-size: 16px;}
    div[data-testid="stToolbar"] {visibility: hidden;}
    .footer {text-align: center; color: gray; margin-top: 50px;}
</style>
""", unsafe_allow_html=True)

# Header
st.title("✨ HumanizerGoo")
st.write("Transform robotic AI text into natural, human-friendly writing.")
st.markdown("---")

# Main Input Area
user_input = st.text_area(
    "Paste your text here:", 
    height=200, 
    placeholder="e.g., The implementation of the algorithm was executed successfully..."
)

# Action Button
if st.button("Humanize Text 🚀", type="primary"):
    if user_input.strip():
        with st.spinner("Humanizing your text..."):
            result = get_humanized_text(user_input)
            
        # Display Result
        st.subheader("Results:")
        st.success("Text successfully processed!")
        st.text_area("Humanized Version:", value=result, height=250)
    else:
        st.warning("Please enter some text to process.")

# Footer
st.markdown('<div class="footer">Powered by Google Gemini API</div>', unsafe_allow_html=True)
