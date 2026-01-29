
# BizPilot AI – Agentic MSME Backend

This is the Python-based backend for **BizPilot AI**, built with **FastAPI** and **Gemini 3**.

## Features
- **Auth**: JWT-based login/signup.
- **Munim Ji AI**: Integrated OCR (Gemini 3 Pro) and NLP (Gemini 3 Flash).
- **Business Logic**: Automated GST calculations, Industry-specific dashboards.
- **Storage**: SQLite local database.

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Configure Environment**:
   Set your Gemini API Key as an environment variable:
   ```bash
   export API_KEY='your_google_ai_studio_key'
   ```

3. **Run Application**:
   ```bash
   uvicorn main:app --reload
   ```

4. **API Documentation**:
   Once running, access the interactive docs at:
   `http://localhost:8000/docs`

## Folder Structure
- `app/models.py`: Database schemas.
- `app/services/ai_engine.py`: Core AI logic (OCR/NLP).
- `app/routes/`: API endpoint definitions.
