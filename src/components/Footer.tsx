import { profileInfo } from '../data/journey';
import { ArrowUp } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#1E293B] bg-[#080B12] py-12 text-[#94A3B8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Monogram & Identity */}
        <div className="flex items-center gap-3.5">
          <div className="w-9 h-9 rounded-lg bg-[#111927] border border-[#1E293B] flex items-center justify-center font-mono font-bold text-sm text-white">
            I<span className="text-[#168FFF]">•</span>T
          </div>
          <div>
            <div className="font-bold text-white tracking-wide text-sm sm:text-base">
              ISMAILA TRAORE
            </div>
            <p className="text-xs font-mono text-[#94A3B8]/80">
              Électronique • Systèmes embarqués • Projets
            </p>
          </div>
        </div>

        {/* Center: Quote from screenshot */}
        <div className="hidden lg:block text-xs font-mono italic text-[#94A3B8]/85 max-w-sm text-center">
          « Comprendre, concevoir, tester et progresser. »
        </div>

        {/* Right Side: Links & Scroll to top */}
        <div className="flex items-center gap-6 text-xs font-mono">
          <a
            href={profileInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#22D3EE] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={profileInfo.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#22D3EE] transition-colors"
          >
            GitHub
          </a>
          <a
            href={`mailto:${profileInfo.email}`}
            className="hover:text-[#22D3EE] transition-colors"
          >
            E-mail
          </a>

          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg bg-[#111927] hover:bg-[#1E293B] text-[#94A3B8] hover:text-white border border-[#1E293B] transition-colors"
            title="Retour en haut"
            aria-label="Retour en haut de page"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

      </div>

      {/* Copyright row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-[#1E293B]/40 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-[#94A3B8]/85">
        <div>
          © {currentYear} Ismaila TRAORE. Tous droits réservés.
        </div>
        <div>
          Étudiant en 2e année de BUT GEII — parcours ESE
        </div>
      </div>
    </footer>
  );
}
