export interface RecentAnalysis {
  id: string;
  prediction: string;
  confidence: number;
  timestamp: number;
  fileName: string;
}

const STORAGE_KEY = 'ai_image_spotter_recent';
const MAX_ITEMS = 5;

export function getRecentAnalyses(): RecentAnalysis[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as RecentAnalysis[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addRecentAnalysis(analysis: Omit<RecentAnalysis, 'id' | 'timestamp'>): RecentAnalysis[] {
  const existing = getRecentAnalyses();
  const newItem: RecentAnalysis = {
    ...analysis,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    timestamp: Date.now(),
  };
  const updated = [newItem, ...existing].slice(0, MAX_ITEMS);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // localStorage might be full or unavailable — fail silently
  }
  return updated;
}

export function clearRecentAnalyses(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
