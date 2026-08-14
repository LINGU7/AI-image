import { ScanEye, AlertTriangle } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-max">
        <div className="max-w-3xl mx-auto">
          <div className="glass-card p-8 sm:p-12 text-center">
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-accent-violet/30 blur-xl rounded-full" />
                <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-violet to-accent-blue flex items-center justify-center">
                  <ScanEye className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              About AI-Image <span className="gradient-text-static">Spotter</span>
            </h2>

            <p className="text-gray-400 leading-relaxed mb-6 text-balance">
              AI-Image Spotter is a computer-vision based prototype designed to estimate whether an
              image is likely authentic or AI-generated. The system uses transfer learning and a
              trained deep-learning classifier to analyze visual patterns.
            </p>

            {/* Disclaimer */}
            <div className="glass rounded-xl p-4 border-l-2 border-warning/50 flex items-start gap-3 text-left">
              <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
              <p className="text-xs text-gray-400 leading-relaxed">
                Predictions are estimates produced by a machine-learning model and should not be
                treated as definitive proof of image authenticity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
