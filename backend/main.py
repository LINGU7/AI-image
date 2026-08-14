"""
AI-Image Spotter — FastAPI Application

This is the main entry point for the AI-Image Spotter backend.

The model is loaded ONCE at startup (not per-request) for performance.

API Endpoints:
    GET  /          — Root endpoint (API info)
    GET  /health    — Health check (includes model status)
    POST /predict   — Analyze an uploaded image

Run the server:
    uvicorn main:app --reload --port 8000

API Documentation (Swagger UI):
    http://localhost:8000/docs
"""

from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from services.predictor import load_model, is_model_loaded, predict

# ─── Create FastAPI App ───────────────────────────────────────────────
app = FastAPI(
    title="AI-Image Spotter API",
    description="Deep-learning powered image authenticity analysis using EfficientNet-B0",
    version="1.0.0",
)

# ─── CORS Configuration ───────────────────────────────────────────────
# Allow the React frontend to call this API during development
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",   # Vite dev server (default)
        "http://localhost:3000",   # Alternative dev port
        "http://127.0.0.1:5173",   # Vite dev server (127.0.0.1)
    ],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization", "X-Client-Info", "Apikey"],
)

# ─── Load Model at Startup ────────────────────────────────────────────
# This runs ONCE when the server starts, not on every request
@app.on_event("startup")
def startup_event():
    print("\n" + "=" * 50)
    print("  AI-Image Spotter — Starting up")
    print("=" * 50)
    load_model()
    print("=" * 50 + "\n")


# ─── Root Endpoint ────────────────────────────────────────────────────
@app.get("/")
async def root():
    """Root endpoint — confirms the API is running."""
    return {"message": "AI-Image Spotter API is running"}


# ─── Health Check ─────────────────────────────────────────────────────
@app.get("/health")
async def health():
    """
    Health check endpoint.

    Returns:
        status: "ok" if the server is running
        model_loaded: True if the ML model loaded successfully
    """
    return {
        "status": "ok",
        "model_loaded": is_model_loaded()
    }


# ─── Prediction Endpoint ─────────────────────────────────────────────
@app.post("/predict")
async def predict_image(file: UploadFile = File(...)):
    """
    Analyze an uploaded image and predict whether it is AI-generated or real.

    Request:
        multipart/form-data with field "file" containing an image

    Response:
        {
            "prediction": "AI-Generated" | "Real",
            "confidence": 94.6,
            "fake_probability": 94.6,
            "real_probability": 5.4,
            "processing_time": 0.84
        }

    Error Responses:
        400 — No file uploaded / invalid file type / file too large
        415 — Non-image file
        422 — Corrupted image
        503 — Model not loaded
        500 — Prediction error
    """
    MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB

    # ── Check 1: No file uploaded ──────────────────────────────────────
    if not file or not file.filename:
        raise HTTPException(status_code=400, detail="No file uploaded. Please provide an image file.")

    # ── Check 2: File type validation ─────────────────────────────────
    allowed_types = ["image/jpeg", "image/png", "image/webp"]
    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=415,
            detail=f"Unsupported file type '{file.content_type}'. Please upload a JPG, PNG, or WEBP image."
        )

    # ── Read file bytes ────────────────────────────────────────────────
    image_bytes = await file.read()

    # ── Check 3: File size validation ─────────────────────────────────
    if len(image_bytes) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=400,
            detail="File is too large. Maximum size is 10 MB."
        )

    # ── Check 4: Empty file ────────────────────────────────────────────
    if len(image_bytes) == 0:
        raise HTTPException(status_code=400, detail="The uploaded file is empty.")

    # ── Check 5: Model loaded? ─────────────────────────────────────────
    if not is_model_loaded():
        raise HTTPException(
            status_code=503,
            detail="Model is not loaded. Please ensure 'ai_image_spotter.pth' is in the model/ directory and restart the server."
        )

    # ── Run Prediction ────────────────────────────────────────────────
    try:
        prediction, confidence, fake_prob, real_prob, proc_time = predict(image_bytes)
    except ValueError as e:
        # Invalid or corrupted image
        raise HTTPException(status_code=422, detail=str(e))
    except Exception as e:
        # Unexpected prediction error
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

    # ── Return Result ──────────────────────────────────────────────────
    return {
        "prediction": prediction,
        "confidence": confidence,
        "fake_probability": fake_prob,
        "real_probability": real_prob,
        "processing_time": proc_time
    }
