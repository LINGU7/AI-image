import { Upload, Sliders, BrainCircuit, Target, Gauge } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    icon: Upload,
    title: 'Upload',
    description: 'Upload a JPG, PNG, or WEBP image.',
  },
  {
    number: '02',
    icon: Sliders,
    title: 'Preprocess',
    description: 'The image is resized and normalized before analysis.',
  },
  {
    number: '03',
    icon: BrainCircuit,
    title: 'Deep Learning',
    description: 'A transfer-learning model analyzes visual patterns.',
  },
  {
    number: '04',
    icon: Target,
    title: 'Prediction',
    description: 'The model classifies the image as likely real or AI-generated.',
  },
  {
    number: '05',
    icon: Gauge,
    title: 'Confidence',
    description: 'The system displays the prediction with a confidence score.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding relative">
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-4">
            <span className="text-xs font-medium text-gray-300">Process</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            How It <span className="gradient-text-static">Works</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            From upload to prediction in five steps — powered by deep learning and computer vision.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="relative group">
                  {/* Icon circle */}
                  <div className="relative flex justify-center mb-5">
                    <div className="absolute inset-0 bg-accent-violet/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative w-24 h-24 rounded-2xl glass-card flex items-center justify-center group-hover:border-accent-violet/40 group-hover:scale-105 transition-all duration-300">
                      <Icon className="w-9 h-9 text-accent-violet" />
                      <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gradient-to-br from-accent-violet to-accent-blue text-white text-xs font-bold flex items-center justify-center">
                        {step.number}
                      </span>
                    </div>
                    {/* Arrow (desktop) */}
                    {index < STEPS.length - 1 && (
                      <div className="hidden lg:block absolute top-1/2 -right-2 -translate-y-1/2 z-10">
                        <svg className="w-4 h-4 text-white/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className="font-display font-semibold text-white mb-1.5">{step.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
