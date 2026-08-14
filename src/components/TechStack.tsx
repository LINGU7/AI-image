import { Code2, Flame, Brain, Eye, Atom, Zap } from 'lucide-react';

const TECH = [
  { name: 'Python', icon: Code2, description: 'Backend language', color: 'from-blue-500/20 to-blue-600/10' },
  { name: 'PyTorch', icon: Flame, description: 'Deep learning framework', color: 'from-orange-500/20 to-red-600/10' },
  { name: 'EfficientNet', icon: Brain, description: 'CNN architecture', color: 'from-green-500/20 to-emerald-600/10' },
  { name: 'OpenCV', icon: Eye, description: 'Computer vision library', color: 'from-cyan-500/20 to-blue-500/10' },
  { name: 'React', icon: Atom, description: 'Frontend library', color: 'from-cyan-400/20 to-blue-500/10' },
  { name: 'Vite', icon: Zap, description: 'Build tool', color: 'from-yellow-500/20 to-amber-600/10' },
];

export default function TechStack() {
  return (
    <section className="section-padding relative">
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-4">
            <span className="text-xs font-medium text-gray-300">Technology</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Built With Modern <span className="gradient-text-static">AI Technology</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A full-stack deep learning pipeline from model training to web interface.
          </p>
        </div>

        {/* Tech cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {TECH.map((tech) => {
            const Icon = tech.icon;
            return (
              <div
                key={tech.name}
                className="group glass-card p-5 text-center hover:border-accent-violet/30 hover:-translate-y-1 transition-all duration-300 cursor-default"
              >
                <div className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${tech.color} border border-white/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-sm font-semibold text-white mb-0.5">{tech.name}</p>
                <p className="text-xs text-gray-500">{tech.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
