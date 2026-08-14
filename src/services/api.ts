export type PredictionLabel = 'Likely AI-Generated' | 'Likely Real';

export interface AnalysisResult {
  prediction: PredictionLabel;
  confidence: number;
  model: string;
  processingTime: number;
  fakeProbability: number;
  realProbability: number;
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

/**
 * analyzeImage — sends an image file to the ML backend for prediction.
 *
 * Currently returns a MOCK response so the frontend can be demoed without
 * the Python backend running. To connect the real backend:
 *   1. Set VITE_API_BASE_URL in your .env to the backend URL
 *   2. Uncomment the fetch() block below and remove the mock block.
 *
 * The real endpoint is POST /predict with multipart/form-data field "file".
 */
export async function analyzeImage(file: File): Promise<AnalysisResult> {
  // ── REAL API (uncomment when backend is ready) ──────────────────────
  // const formData = new FormData();
  // formData.append('file', file);
  //
  // const response = await fetch(`${API_BASE_URL}/predict`, {
  //   method: 'POST',
  //   body: formData,
  // });
  //
  // if (!response.ok) {
  //   const error = await response.json().catch(() => ({}));
  //   throw new Error(error.error ?? 'Unable to analyze this image. Please try another image.');
  // }
  //
  // const data = await response.json();
  // return {
  //   prediction: data.prediction === 'AI-Generated' ? 'Likely AI-Generated' : 'Likely Real',
  //   confidence: data.confidence,
  //   model: 'EfficientNet-B0',
  //   processingTime: data.processing_time ?? 0,
  //   fakeProbability: data.fake_probability,
  //   realProbability: data.real_probability,
  // };

  // ── MOCK RESPONSE (for frontend demo) ───────────────────────────────
  await new Promise((resolve) => setTimeout(resolve, 2800));

  // Deterministic-ish pseudo-random result for demo variety
  const seed = file.name.length + file.size;
  const isFake = seed % 3 !== 0; // ~66% fake for demo drama
  const baseConfidence = 85 + (seed % 13); // 85–97%
  const confidence = Math.min(97.8, baseConfidence + Math.random() * 2);

  const fakeProb = isFake ? confidence : 100 - confidence;
  const realProb = isFake ? 100 - confidence : confidence;

  return {
    prediction: isFake ? 'Likely AI-Generated' : 'Likely Real',
    confidence: Math.round(confidence * 10) / 10,
    model: 'EfficientNet-B0',
    processingTime: Math.round((0.6 + Math.random() * 0.5) * 100) / 100,
    fakeProbability: Math.round(fakeProb * 10) / 10,
    realProbability: Math.round(realProb * 10) / 10,
  };
}

/**
 * checkHealth — pings the backend /health endpoint.
 * Returns null if the backend is unreachable (e.g. running in mock mode).
 */
export async function checkHealth(): Promise<{ status: string; model_loaded: boolean } | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}
