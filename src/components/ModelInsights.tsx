import { useState } from 'react';
import { ChevronDown, Tag, Gauge, Cpu, Image as ImageIcon, Clock, Flame } from 'lucide-react';
import type { AnalysisResult } from '@/services/api';

interface ModelInsightsProps {
  result: AnalysisResult;
  fileName: string;
  fileSize: number;
  dimensions: { width: number; height: number } | null;
}

export default function ModelInsights({ result, fileName, fileSize, dimensions }: ModelInsightsProps) {
  const [expanded, setExpanded] = useState(false);

  const formatSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const insights = [
    { icon: Tag, label: 'Prediction', value: result.prediction, color: result.prediction === 'Likely AI-Generated' ? 'text-fake-light' : 'text-real-light' },
    { icon: Gauge, label: 'Confidence', value: `${result.confidence}%`, color: 'text-white' },
    { icon: Cpu, label: 'Model', value: result.model, color: 'text-white' },
    { icon: ImageIcon, label: 'Image Size', value: dimensions ? `${dimensions.width}×${dimensions.height}` : 'N/A', color: 'text-white' },
    { icon: Clock, label: 'Processing Time', value: `${result.processingTime}s`, color: 'text-white' },
  ];

  return (
    <div className="glass-card overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-5 sm:p-6 hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-accent-violet/15 flex items-center justify-center">
            <Flame className="w-4.5 h-4.5 text-accent-violet" />
          </div>
          <div className="text-left">
            <h3 className="font-display font-semibold text-white">Model Insights</h3>
            <p className="text-xs text-gray-500">Technical details and explainability</p>
          </div>
        </div>
        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
      </button>

      {expanded && (
        <div className="px-5 sm:px-6 pb-6 animate-fade-in">
          <div className="border-t border-white/10 pt-5">
            {/* Insight grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
              {insights.map((insight) => {
                const Icon = insight.icon;
                return (
                  <div key={insight.label} className="glass rounded-lg p-3">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <Icon className="w-3.5 h-3.5 text-gray-500" />
                      <span className="text-xs text-gray-500">{insight.label}</span>
                    </div>
                    <p className={`text-sm font-medium ${insight.color}`}>{insight.value}</p>
                  </div>
                );
              })}
            </div>

            {/* Additional details */}
            <div className="glass rounded-lg p-4 mb-6">
              <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">Probability Distribution</p>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-fake-light w-24 shrink-0">AI-Generated</span>
                  <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-fake-dark to-fake-light" style={{ width: `${result.fakeProbability}%` }} />
                  </div>
                  <span className="text-xs font-medium text-fake-light tabular-nums w-12 text-right">
                    {result.fakeProbability}%
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-real-light w-24 shrink-0">Real</span>
                  <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-real-dark to-real-light" style={{ width: `${result.realProbability}%` }} />
                  </div>
                  <span className="text-xs font-medium text-real-light tabular-nums w-12 text-right">
                    {result.realProbability}%
                  </span>
                </div>
              </div>
            </div>

            {/* Grad-CAM placeholder */}
            <div className="glass rounded-lg p-4 border border-dashed border-white/10">
              <div className="flex items-center gap-2 mb-2">
                <Flame className="w-4 h-4 text-warning" />
                <p className="text-sm font-medium text-white">Visual Explanation</p>
                <span className="text-xs text-gray-500 ml-auto">Not yet implemented</span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Explainability visualization will appear here. A Grad-CAM heatmap will highlight the
                image regions that most influenced the model&apos;s prediction.
              </p>
            </div>

            {/* File info */}
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-xs text-gray-500">
              <span>File: {fileName}</span>
              <span>Size: {formatSize(fileSize)}</span>
              <span>Input: 224×224 (resized)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
