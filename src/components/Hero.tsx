import { ScanEye, ArrowRight, Play, Sparkles } from 'lucide-react';

interface HeroProps {
  onAnalyzeClick: () => void;
}

export default function Hero({ onAnalyzeClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 rounded-full bg-accent-violet/20 blur-[120px] animate-float" />
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-accent-blue/15 blur-[140px] animate-float-slow" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-accent-pink/10 blur-[100px] animate-pulse-glow" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 animate-fade-in-down">
            <Sparkles className="w-3.5 h-3.5 text-accent-violet" />
            <span className="text-xs font-medium text-gray-300 tracking-wide">
              Deep Learning • Computer Vision • Transfer Learning
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance mb-6 animate-fade-in-up">
            Detect{' '}
            <span className="gradient-text">AI-Generated</span>
            <br />
            Images with AI
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10 text-balance animate-fade-in-up animate-delay-200">
            Upload an image and let our deep-learning model analyze visual patterns to estimate
            whether it is real or AI-generated.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animate-delay-300">
            <button onClick={onAnalyzeClick} className="btn-primary w-full sm:w-auto text-base px-8 py-3.5">
              <ScanEye className="w-5 h-5" />
              Analyze an Image
              <ArrowRight className="w-4 h-4" />
            </button>
            <a href="#how-it-works" className="btn-secondary w-full sm:w-auto text-base px-8 py-3.5">
              <Play className="w-4 h-4" />
              How It Works
            </a>
          </div>

          {/* Trust line */}
          <div className="mt-16 flex items-center justify-center gap-8 text-gray-500 animate-fade-in animate-delay-500">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-real animate-pulse" />
              <span className="text-xs font-medium">EfficientNet-B0</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-white/10" />
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent-blue animate-pulse" />
              <span className="text-xs font-medium">PyTorch Powered</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-white/10" />
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent-violet animate-pulse" />
              <span className="text-xs font-medium">Transfer Learning</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-base-900 to-transparent pointer-events-none" />
    </section>
  );
}
