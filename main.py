
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv(".env.local")

# Ensure API_KEY is set for the Gemini Client
if "API_KEY" not in os.environ and "GEMINI_API_KEY" in os.environ:
    os.environ["API_KEY"] = os.environ["GEMINI_API_KEY"]

from app.database import engine, Base
from app.routes import auth, business, invoice, gst, dashboard

# Initialize database
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="BizPilot AI Backend",
    description="The agentic backend for MSME automation powered by Munim Ji AI.",
    version="1.0.0"
)

# CORS configuration for frontend integration
origins = [
    "http://localhost:3000",
    "https://your-vercel-app-name.vercel.app", 
    "*"# TODO: Replace with your Vercel app URL
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Routers
app.include_router(auth.router)
app.include_router(business.router)
app.include_router(invoice.router)
app.include_router(gst.router)
app.include_router(dashboard.router)

@app.get("/")
def root():
    return {"status": "BizPilot AI Agentic Node Active", "version": "2026.1"}
