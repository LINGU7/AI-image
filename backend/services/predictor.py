"""
AI-Image Spotter — Prediction Service

This module handles:
1. Loading the trained EfficientNet-B0 model (ONCE at startup)
2. Preprocessing uploaded images
3. Running inference and returning predictions

The model file (ai_image_spotter.pth) must be placed in:
    backend/model/ai_image_spotter.pth

Class mapping (DO NOT reverse):
    Class 0 = Fake / AI-Generated
    Class 1 = Real
"""

import io
from typing import Tuple

import torch
import torch.nn as nn
from PIL import Image
from torchvision import transforms
from torchvision.models import efficientnet_b0

# ─── Model Configuration ──────────────────────────────────────────────
MODEL_PATH = "model/ai_image_spotter.pth"
IMAGE_SIZE = 224
IMAGENET_MEAN = [0.485, 0.456, 0.406]
IMAGENET_STD = [0.229, 0.224, 0.225]

# Class mapping — DO NOT change this order
CLASS_NAMES = {0: "AI-Generated", 1: "Real"}

# ─── Preprocessing Pipeline ───────────────────────────────────────────
# Only resize + tensor + normalize for inference (NO training augmentations)
preprocess = transforms.Compose([
    transforms.Resize((IMAGE_SIZE, IMAGE_SIZE)),
    transforms.ToTensor(),
    transforms.Normalize(mean=IMAGENET_MEAN, std=IMAGENET_STD),
])

# ─── Global Model Instance ────────────────────────────────────────────
# Loaded ONCE when the module is imported, not per-request
_model = None
_model_loaded = False


def load_model() -> bool:
    """
    Load the EfficientNet-B0 model with 2 output classes and trained weights.

    Returns:
        True if the model loaded successfully, False otherwise.
    """
    global _model, _model_loaded

    try:
        # Build the EfficientNet-B0 architecture WITHOUT pretrained weights
        model = efficientnet_b0(weights=None)

        # Replace the final classifier to output 2 classes (Fake / Real)
        model.classifier[1] = nn.Linear(
            model.classifier[1].in_features,
            2
        )

        # Load our trained weights
        state_dict = torch.load(
            MODEL_PATH,
            map_location="cpu"
        )
        model.load_state_dict(state_dict)

        # Set to evaluation mode (disables dropout, batch norm uses running stats)
        model.eval()

        _model = model
        _model_loaded = True
        print(f"[AI-Image Spotter] Model loaded successfully from {MODEL_PATH}")
        return True

    except FileNotFoundError:
        print(f"[AI-Image Spotter] ERROR: Model file not found at {MODEL_PATH}")
        print("[AI-Image Spotter] Place 'ai_image_spotter.pth' in the model/ directory.")
        _model_loaded = False
        return False

    except Exception as e:
        print(f"[AI-Image Spotter] ERROR loading model: {e}")
        _model_loaded = False
        return False


def is_model_loaded() -> bool:
    """Check if the model has been loaded successfully."""
    return _model_loaded


def preprocess_image(image: Image.Image) -> torch.Tensor:
    """
    Preprocess a PIL image for model inference:
    1. Convert to RGB
    2. Resize to 224×224
    3. Convert to tensor
    4. Normalize with ImageNet statistics

    Args:
        image: PIL Image (any mode)

    Returns:
        Tensor of shape (1, 3, 224, 224) — batch dimension added
    """
    # Step 1: Convert to RGB (handles RGBA, grayscale, palette, etc.)
    if image.mode != "RGB":
        image = image.convert("RGB")

    # Steps 2-4: Apply preprocessing transforms
    image_tensor = preprocess(image)

    # Add batch dimension: (3, 224, 224) → (1, 3, 224, 224)
    image_tensor = image_tensor.unsqueeze(0)

    return image_tensor


def predict(image_bytes: bytes) -> Tuple[str, float, float, float, float]:
    """
    Run prediction on an image.

    Args:
        image_bytes: Raw image file bytes

    Returns:
        Tuple of:
        - prediction label (string): "AI-Generated" or "Real"
        - confidence (float): percentage confidence (0-100)
        - fake_probability (float): percentage (0-100)
        - real_probability (float): percentage (0-100)
        - processing_time (float): seconds

    Raises:
        ValueError: If the model is not loaded or image is invalid
    """
    import time

    if not _model_loaded or _model is None:
        raise ValueError("Model is not loaded. Check if ai_image_spotter.pth exists.")

    start_time = time.time()

    # Step 1: Open image from bytes
    try:
        image = Image.open(io.BytesIO(image_bytes))
    except Exception:
        raise ValueError("Invalid image file or corrupted image data.")

    # Step 2: Preprocess
    image_tensor = preprocess_image(image)

    # Step 3: Run inference (no gradient computation needed)
    with torch.no_grad():
        outputs = _model(image_tensor)

    # Step 4: Apply softmax to get probabilities
    probabilities = torch.softmax(outputs, dim=1)

    # Step 5: Get predicted class
    predicted_class = torch.argmax(probabilities, dim=1).item()

    # Step 6: Get confidence (probability of the predicted class)
    confidence = probabilities[0][predicted_class].item()

    # Step 7: Get individual class probabilities
    fake_probability = probabilities[0][0].item()  # Class 0 = Fake
    real_probability = probabilities[0][1].item()   # Class 1 = Real

    # Step 8: Map class to label
    prediction_label = CLASS_NAMES[predicted_class]

    # Calculate processing time
    processing_time = round(time.time() - start_time, 4)

    # Convert to percentages and round to 1 decimal place
    confidence_pct = round(confidence * 100, 1)
    fake_pct = round(fake_probability * 100, 1)
    real_pct = round(real_probability * 100, 1)

    return prediction_label, confidence_pct, fake_pct, real_pct, processing_time
