# AI-Image Spotter — Backend

FastAPI backend that serves a trained **EfficientNet-B0** PyTorch model to predict whether an uploaded image is **AI-Generated** or **Real**.

## Project Structure

```
backend/
├── main.py              # FastAPI app with /predict, /health, and / endpoints
├── model/
│   └── ai_image_spotter.pth   # ← Place your trained model here
├── services/
│   └── predictor.py     # Model loading + preprocessing + inference
├── requirements.txt
└── README.md
```

## Setup

### 1. Create a Virtual Environment

```bash
cd backend
python -m venv venv

# Activate it:
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

> **Note on PyTorch:** If the default `torch` wheel doesn't match your system (especially for GPU support), install from the official PyTorch index:
>
> ```bash
> pip install torch torchvision --index-url https://download.pytorch.org/whl/cpu
> ```
>
> For GPU (CUDA 12.1):
> ```bash
> pip install torch torchvision --index-url https://download.pytorch.org/whl/cu121
> ```

### 3. Place the Model File

Copy your trained model to:

```
backend/model/ai_image_spotter.pth
```

The model must be an **EfficientNet-B0** with the final classifier changed to 2 outputs:

```python
model.classifier[1] = nn.Linear(model.classifier[1].in_features, 2)
```

**Class mapping (do not reverse):**
| Class | Label |
|-------|-------|
| 0 | Fake / AI-Generated |
| 1 | Real |

### 4. Start the Server

```bash
uvicorn main:app --reload --port 8000
```

You should see:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
==================================================
  AI-Image Spotter — Starting up
==================================================
[AI-Image Spotter] Model loaded successfully from model/ai_image_spotter.pth
==================================================
```

### 5. Open API Documentation

FastAPI auto-generates interactive Swagger UI:

```
http://localhost:8000/docs
```

You can test the `/predict` endpoint directly from the browser.

## API Reference

### `GET /`
Root endpoint — confirms the API is running.

**Response:**
```json
{ "message": "AI-Image Spotter API is running" }
```

---

### `GET /health`
Health check — confirms the server and model status.

**Response:**
```json
{
  "status": "ok",
  "model_loaded": true
}
```

---

### `POST /predict`
Analyze an uploaded image.

**Request:** `multipart/form-data` with field `file`

**Response (AI-generated image):**
```json
{
  "prediction": "AI-Generated",
  "confidence": 94.6,
  "fake_probability": 94.6,
  "real_probability": 5.4,
  "processing_time": 0.84
}
```

**Response (real image):**
```json
{
  "prediction": "Real",
  "confidence": 91.3,
  "fake_probability": 8.7,
  "real_probability": 91.3,
  "processing_time": 0.72
}
```

**Error Responses:**

| Status | Cause |
|--------|-------|
| 400 | No file / empty file / file too large (>10 MB) |
| 415 | Unsupported file type (not JPG/PNG/WEBP) |
| 422 | Corrupted or invalid image |
| 503 | Model not loaded |
| 500 | Unexpected prediction error |

## Testing

### Using curl

```bash
curl -X POST http://localhost:8000/predict \
  -F "file=@test_image.jpg"
```

### Using Python

```python
import requests

url = "http://localhost:8000/predict"
files = {"file": open("test_image.jpg", "rb")}
response = requests.post(url, files=files)
print(response.json())
```

### Using Swagger UI

Go to [http://localhost:8000/docs](http://localhost:8000/docs), find the `POST /predict` endpoint, click **Try it out**, upload an image, and click **Execute**.

## How It Works

```
React Frontend
      ↓
POST /predict (multipart/form-data)
      ↓
FastAPI receives UploadFile
      ↓
Pillow opens image → converts to RGB
      ↓
Resize to 224×224 + ToTensor + Normalize
      ↓
EfficientNet-B0 forward pass
      ↓
Softmax → probabilities
      ↓
argmax → predicted class
      ↓
JSON response (prediction + confidence + probabilities)
      ↓
React displays result
```

## Connecting the Frontend

The React frontend (`src/services/api.ts`) is pre-configured to call this API. To switch from mock mode to the real backend:

1. Set `VITE_API_BASE_URL` in your `.env` file:
   ```
   VITE_API_BASE_URL=http://localhost:8000
   ```
2. In `src/services/api.ts`, uncomment the real API block and remove the mock block.
3. Restart the frontend dev server.

## Troubleshooting

**"Model file not found"**
Ensure `ai_image_spotter.pth` is in `backend/model/`.

**"Model is not loaded" (503)**
Check the server startup logs for the specific error. Common causes: wrong PyTorch version, CUDA mismatch, corrupted `.pth` file.

**CORS errors from the frontend**
The backend allows `http://localhost:5173` by default. If your frontend runs on a different port, add it to the `allow_origins` list in `main.py`.
