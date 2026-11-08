from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sys

app = FastAPI(
    title="Next.js Python FastAPI Backend",
    description="Python FastAPI backend running serverless on Vercel with Next.js frontend",
    version="1.0.0",
    docs_url="/api/py/docs",
    openapi_url="/api/py/openapi.json",
)

# CORS middleware for local cross-origin calls if needed
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class EchoRequest(BaseModel):
    message: str

class EchoResponse(BaseModel):
    received: str
    status: str
    uppercase: str
    character_count: int

@app.get("/api/py/health")
@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "FastAPI on Vercel",
        "python_version": sys.version.split()[0],
    }

@app.get("/api/py/hello")
@app.get("/api/hello")
def hello():
    return {
        "message": "Hello from the Python FastAPI backend!",
        "framework": "FastAPI",
        "status": "online",
        "python_version": sys.version.split()[0],
    }

@app.post("/api/py/echo", response_model=EchoResponse)
@app.post("/api/echo", response_model=EchoResponse)
def echo_message(payload: EchoRequest):
    return {
        "received": payload.message,
        "status": "success",
        "uppercase": payload.message.upper(),
        "character_count": len(payload.message),
    }
