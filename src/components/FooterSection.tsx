import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';

interface FooterSectionProps {
  onOpenContact: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onOpenContact }) => {
  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="py-28 sm:py-44 px-6 sm:px-12 md:px-16 bg-transparent text-white relative z-10 border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-24">
        {/* Main Kinetic Headline & Shameless Plug */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-4">
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-black font-display uppercase tracking-[-0.03em] leading-[0.92] text-white">
              Let's build <br />
              <span className="text-zinc-500">the future</span> <br />
              <span className="text-zinc-200">together with</span> <br />
              innovative technologies.
            </h2>
          </div>

          <div className="lg:col-span-4 space-y-6 lg:pt-4">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold font-display uppercase text-white tracking-tight">
                {personalInfo.brandName}
              </h3>
              <p className="text-sm text-zinc-400 font-sans leading-relaxed">
                {personalInfo.role} passionate about creating intelligent solutions and high-performance digital products.
              </p>
            </div>

            <button
              onClick={onOpenContact}
              className="px-6 py-3.5 rounded-full bg-white text-black font-semibold text-xs font-mono uppercase tracking-wider hover:bg-accent transition-colors block"
              data-cursor="pointer"
            >
              Get in Touch
            </button>
          </div>
        </div>

        {/* Minimal Social Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 border-t border-white/10 font-mono text-xs sm:text-sm">
          {socialLinks.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="group py-2 flex items-center justify-between text-zinc-400 hover:text-white transition-colors"
              data-cursor="pointer"
            >
              <span className="uppercase">{s.name}</span>
              <span className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform text-zinc-600 group-hover:text-accent">
                ↗
              </span>
            </a>
          ))}
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10 text-xs font-mono text-zinc-500">
          <div className="flex items-center gap-2">
            <span>© {personalInfo.year} {personalInfo.brandName}</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors uppercase tracking-wider py-1 px-3 rounded-full hover:bg-white/5"
            data-cursor="pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
