import { RotateCcw, Eye, Download, Cpu, Clock, Image as ImageIcon, Tag } from 'lucide-react';
import type { AnalysisResult } from '@/services/api';
import ConfidenceIndicator from './ConfidenceIndicator';

interface ResultCardProps {
  result: AnalysisResult;
  fileName: string;
  fileSize: number;
  previewUrl: string;
  dimensions: { width: number; height: number } | null;
  onReset: () => void;
  onViewDetails: () => void;
}

export default function ResultCard({
  result,
  fileName,
  fileSize,
  previewUrl,
  dimensions,
  onReset,
  onViewDetails,
}: ResultCardProps) {
  const isFake = result.prediction === 'Likely AI-Generated';
  const color = isFake ? 'fake' : 'real';
  const formatSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handleDownloadReport = () => {
    const report = {
      application: 'AI-Image Spotter',
      date: new Date().toISOString(),
      file: { name: fileName, size: formatSize(fileSize) },
      result: {
        prediction: result.prediction,
        confidence: `${result.confidence}%`,
        model: result.model,
        processingTime: `${result.processingTime}s`,
        fakeProbability: `${result.fakeProbability}%`,
        realProbability: `${result.realProbability}%`,
      },
      disclaimer: 'Predictions are estimates produced by a machine-learning model and should not be treated as definitive proof of image authenticity.',
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-image-spotter-report-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="glass-card p-6 sm:p-8 animate-bounce-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-6 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className={`w-2 h-2 rounded-full bg-${color} animate-pulse`} />
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Analysis Result
          </span>
        </div>
        <span className="text-xs text-gray-500 font-mono">
          {new Date().toLocaleTimeString()}
        </span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left: Image */}
        <div className="flex-shrink-0 mx-auto lg:mx-0">
          <div className="relative rounded-xl overflow-hidden border border-white/10 w-full max-w-xs">
            <img src={previewUrl} alt={fileName} className="w-full h-auto" />
            {/* Prediction badge overlay */}
            <div className={`absolute top-3 left-3 px-3 py-1.5 rounded-lg backdrop-blur-md text-xs font-semibold flex items-center gap-1.5
              ${isFake ? 'bg-fake/20 text-fake-light border border-fake/30' : 'bg-real/20 text-real-light border border-real/30'}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full bg-${color}`} />
              {result.prediction}
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="flex-1 flex flex-col">
          {/* Prediction label */}
          <div className="mb-6">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1.5">Prediction</p>
            <h3 className={`font-display text-3xl sm:text-4xl font-bold ${
              isFake ? 'text-fake-light' : 'text-real-light'
            }`}>
              {result.prediction}
            </h3>
          </div>

          {/* Confidence indicator + bar */}
          <div className="flex flex-col sm:flex-row items-center gap-6 mb-6">
            <ConfidenceIndicator confidence={result.confidence} isFake={isFake} />

            {/* Confidence bar + details */}
            <div className="flex-1 w-full space-y-4">
              {/* Confidence bar */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-gray-400">Confidence Score</span>
                  <span className={`text-sm font-semibold ${isFake ? 'text-fake-light' : 'text-real-light'}`}>
                    {result.confidence}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${
                      isFake ? 'from-fake-dark to-fake-light' : 'from-real-dark to-real-light'
                    } animate-progress`}
                    style={{ width: `${result.confidence}%` }}
                  />
                </div>
              </div>

              {/* Probability breakdown */}
              <div className="grid grid-cols-2 gap-3">
                <div className="glass rounded-lg p-3">
                  <p className="text-xs text-gray-500 mb-1">AI-Generated</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-fake"
                        style={{ width: `${result.fakeProbability}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-fake-light tabular-nums">
                      {result.fakeProbability}%
                    </span>
                  </div>
                </div>
                <div className="glass rounded-lg p-3">
                  <p className="text-xs text-gray-500 mb-1">Real</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-real"
                        style={{ width: `${result.realProbability}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-real-light tabular-nums">
                      {result.realProbability}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Metadata grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
            <div className="glass rounded-lg p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Tag className="w-3 h-3 text-gray-500" />
                <span className="text-xs text-gray-500">Classification</span>
              </div>
              <p className="text-sm font-medium text-white">{result.prediction}</p>
            </div>
            <div className="glass rounded-lg p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Cpu className="w-3 h-3 text-gray-500" />
                <span className="text-xs text-gray-500">Model</span>
              </div>
              <p className="text-sm font-medium text-white">{result.model}</p>
            </div>
            <div className="glass rounded-lg p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Clock className="w-3 h-3 text-gray-500" />
                <span className="text-xs text-gray-500">Processing Time</span>
              </div>
              <p className="text-sm font-medium text-white">{result.processingTime}s</p>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="glass rounded-lg p-3 mb-6 border-l-2 border-warning/50">
            <p className="text-xs text-gray-400 leading-relaxed">
              Predictions are estimates produced by a machine-learning model and should not be
              treated as definitive proof of image authenticity.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button onClick={onReset} className="btn-primary text-sm flex-1">
              <RotateCcw className="w-4 h-4" />
              Analyze Another Image
            </button>
            <button onClick={onViewDetails} className="btn-secondary text-sm flex-1">
              <Eye className="w-4 h-4" />
              View Details
            </button>
            <button onClick={handleDownloadReport} className="btn-secondary text-sm sm:flex-1">
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Download Report</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
