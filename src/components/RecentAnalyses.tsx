import { useEffect, useState } from 'react';
import { History, Trash2, Clock } from 'lucide-react';
import { getRecentAnalyses, clearRecentAnalyses, type RecentAnalysis } from '@/services/recentAnalyses';

interface RecentAnalysesProps {
  refreshTrigger: number;
}

export default function RecentAnalyses({ refreshTrigger }: RecentAnalysesProps) {
  const [analyses, setAnalyses] = useState<RecentAnalysis[]>([]);

  useEffect(() => {
    setAnalyses(getRecentAnalyses());
  }, [refreshTrigger]);

  const handleClear = () => {
    clearRecentAnalyses();
    setAnalyses([]);
  };

  const formatTime = (timestamp: number): string => {
    const diff = Date.now() - timestamp;
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <section className="section-padding relative">
      <div className="container-max">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-accent-violet/15 flex items-center justify-center">
              <History className="w-4.5 h-4.5 text-accent-violet" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-white">Recent Analyses</h2>
              <p className="text-xs text-gray-500">This browser session only</p>
            </div>
          </div>
          {analyses.length > 0 && (
            <button
              onClick={handleClear}
              className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-red-400 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear
            </button>
          )}
        </div>

        {/* List */}
        {analyses.length === 0 ? (
          <div className="glass-card p-8 text-center">
            <Clock className="w-8 h-8 text-gray-600 mx-auto mb-3" />
            <p className="text-sm text-gray-500">No recent analyses yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {analyses.map((analysis) => {
              const isFake = analysis.prediction === 'Likely AI-Generated';
              return (
                <div
                  key={analysis.id}
                  className="glass-card p-4 flex items-center justify-between hover:border-white/20 transition-colors animate-fade-in-up"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`w-2 h-2 rounded-full ${isFake ? 'bg-fake' : 'bg-real'}`} />
                      <p className={`text-sm font-medium truncate ${isFake ? 'text-fake-light' : 'text-real-light'}`}>
                        {analysis.prediction}
                      </p>
                    </div>
                    <p className="text-xs text-gray-500 truncate">{analysis.fileName}</p>
                    <p className="text-xs text-gray-600 mt-0.5">{formatTime(analysis.timestamp)}</p>
                  </div>
                  <div className="text-right shrink-0 ml-3">
                    <p className="text-lg font-bold text-white tabular-nums">{analysis.confidence}%</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
