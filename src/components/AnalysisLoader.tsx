import { useEffect, useState } from 'react';
import { Brain, Cpu, Sparkles, Loader2 } from 'lucide-react';

const STEPS = [
  { icon: Cpu, label: 'Extracting visual features...', detail: 'Analyzing pixel patterns and texture' },
  { icon: Brain, label: 'Running deep-learning model...', detail: 'EfficientNet-B0 inference in progress' },
  { icon: Sparkles, label: 'Generating prediction...', detail: 'Computing confidence scores' },
];

export default function AnalysisLoader() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const stepDuration = 900; // ~2.7s total, matches mock API delay
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, stepDuration);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-card p-8 sm:p-12 animate-scale-in">
      <div className="flex flex-col items-center text-center">
        {/* Animated spinner */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-accent-violet/20 blur-2xl rounded-full animate-pulse-glow" />
          <div className="relative w-20 h-20 rounded-full border-4 border-white/10 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-accent-violet border-r-accent-blue animate-spin-slow" />
            <Loader2 className="w-8 h-8 text-accent-violet animate-spin" />
          </div>
        </div>

        {/* Title */}
        <h3 className="font-display text-2xl font-semibold text-white mb-2">
          Analyzing Image
        </h3>
        <p className="text-sm text-gray-400 mb-8">
          Our deep-learning model is processing your image
        </p>

        {/* Steps */}
        <div className="w-full max-w-md space-y-4">
          {STEPS.map((step, index) => {
            const isActive = index === currentStep;
            const isDone = index < currentStep;
            const Icon = step.icon;

            return (
              <div
                key={index}
                className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-500 ${
                  isActive ? 'bg-white/5 scale-[1.02]' : 'opacity-50'
                }`}
              >
                <div
                  className={`relative shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-500 ${
                    isDone
                      ? 'bg-real/15 text-real'
                      : isActive
                        ? 'bg-accent-violet/15 text-accent-violet'
                        : 'bg-white/5 text-gray-500'
                  }`}
                >
                  {isDone ? (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <Icon className={`w-5 h-5 ${isActive ? 'animate-pulse' : ''}`} />
                  )}
                </div>
                <div className="text-left flex-1">
                  <p className={`text-sm font-medium transition-colors duration-300 ${
                    isActive ? 'text-white' : isDone ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    {step.label}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {step.detail}
                  </p>
                </div>
                {isActive && (
                  <Loader2 className="w-4 h-4 text-accent-violet animate-spin shrink-0" />
                )}
              </div>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="w-full max-w-md mt-8">
          <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent-violet to-accent-blue transition-all duration-500"
              style={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
