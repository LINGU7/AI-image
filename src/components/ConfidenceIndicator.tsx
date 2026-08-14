import { useEffect, useState } from 'react';

interface ConfidenceIndicatorProps {
  confidence: number;
  isFake: boolean;
}

export default function ConfidenceIndicator({ confidence, isFake }: ConfidenceIndicatorProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let frame: number;
    const start = performance.now();
    const duration = 1200;

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(eased * confidence);
      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [confidence]);

  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (displayValue / 100) * circumference;
  const color = isFake ? '#ec4899' : '#10b981';
  const colorLight = isFake ? '#f472b6' : '#34d399';

  return (
    <div className="relative w-48 h-48 sm:w-52 sm:h-52 mx-auto">
      {/* Glow */}
      <div
        className="absolute inset-4 rounded-full blur-2xl opacity-30 transition-colors"
        style={{ backgroundColor: color }}
      />

      <svg className="relative w-full h-full -rotate-90" viewBox="0 0 200 200">
        {/* Background circle */}
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="12"
        />
        {/* Gradient definition */}
        <defs>
          <linearGradient id="confidenceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor={colorLight} />
          </linearGradient>
        </defs>
        {/* Progress circle */}
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="url(#confidenceGradient)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-100"
        />
      </svg>

      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-4xl sm:text-5xl font-bold text-white tabular-nums">
          {displayValue.toFixed(1)}%
        </span>
        <span className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Confidence</span>
      </div>
    </div>
  );
}
