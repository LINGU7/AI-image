import { ScanEye, Github } from 'lucide-react';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Analyze', href: '#analyze' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-base-800/50">
      <div className="container-max px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          {/* Left: Logo + description */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-violet to-accent-blue flex items-center justify-center">
                <ScanEye className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="font-display font-semibold text-base">AI-Image Spotter</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Deep-learning powered image authenticity analysis.
            </p>
          </div>

          {/* Center: Links */}
          <div className="flex flex-col sm:flex-row gap-8">
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Navigation</p>
              <ul className="space-y-2">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-sm text-gray-500 hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Resources</p>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <Github className="w-3.5 h-3.5" />
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-600">© 2026 AI-Image Spotter</p>
          <p className="text-xs text-gray-600">Built for Hackathon • Deep Learning • Computer Vision</p>
        </div>
      </div>
    </footer>
  );
}
