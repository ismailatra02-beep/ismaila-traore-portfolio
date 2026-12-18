import { useState, useEffect } from 'react';
import { Menu, X, FileText, ChevronRight } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';

interface NavbarProps {
  onOpenResume: () => void;
}

export function Navbar({ onOpenResume }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.25 });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Accueil', href: '#hero' },
    { label: 'Projets', href: '#projects' },
    { label: 'Compétences', href: '#skills' },
    { label: 'Expériences', href: '#experiences' },
    { label: 'À propos', href: '#about' },
    { label: 'Parcours', href: '#journey' },
    { label: 'Résultats', href: '#transcripts' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#080B12]/85 backdrop-blur-md border-b border-[#1E293B]/80 py-3 shadow-lg shadow-black/40'
          : 'bg-transparent py-5'
      }`}
    >
      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px origin-left bg-gradient-to-r from-[#168FFF] via-[#22D3EE] to-[#168FFF]"
        style={{ scaleX: progressScale }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand identity */}
        <a
          href="#hero"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#168FFF]"
          id="nav-logo"
        >
          {/* Minimalist circuit monogram */}
          <div className="relative w-10 h-10 rounded-lg bg-[#111927] border border-[#1E293B] flex items-center justify-center overflow-hidden group-hover:border-[#168FFF]/60 transition-colors">
            <span className="font-mono font-bold text-base tracking-tighter text-white group-hover:text-[#22D3EE] transition-colors">
              I<span className="text-[#168FFF]">•</span>T
            </span>
            <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-[#168FFF] rounded-full blur-[1px] opacity-70 group-hover:opacity-100 transition-opacity" />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm sm:text-base text-white tracking-wide">
                ISMAILA <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#168FFF] to-[#22D3EE]">TRAORE</span>
              </span>
              <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-medium bg-[#168FFF]/10 text-[#22D3EE] border border-[#168FFF]/25">
                BUT GEII ESE
              </span>
            </div>
            <span className="hidden md:block text-[10px] font-mono text-[#94A3B8]/85 tracking-wider uppercase">
              CONCEVOIR • APPRENDRE • TESTER • PROGRESSER
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Navigation principale" className="hidden xl:flex items-center gap-0 2xl:gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-2 py-1.5 text-xs 2xl:text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#111927]/60 rounded-md transition-all duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions (CV & Contact CTA) */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenResume}
            id="nav-cv-button"
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono font-medium text-[#22D3EE] bg-[#111927] hover:bg-[#1E293B] border border-[#168FFF]/40 hover:border-[#168FFF] rounded-md transition-all duration-200"
          >
            <FileText className="w-3.5 h-3.5 text-[#168FFF]" aria-hidden="true" />
            <span>CV</span>
          </button>

          <a
            href="#contact"
            id="nav-contact-button"
            className="flex items-center gap-1 px-4 py-1.5 text-xs font-medium text-white bg-[#168FFF] hover:bg-[#168FFF]/90 rounded-md transition-all duration-200 glow-electric-subtle"
          >
            <span>Me contacter</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 xl:hidden">
          <button
            onClick={onOpenResume}
            className="px-2.5 py-1.5 text-xs font-mono text-[#22D3EE] bg-[#111927] border border-[#168FFF]/40 rounded-md sm:hidden"
            aria-label="Voir le CV"
          >
            CV
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle"
            className="p-2 text-[#94A3B8] hover:text-white rounded-md bg-[#111927] border border-[#1E293B]"
            aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="xl:hidden bg-[#080B12]/98 border-b border-[#1E293B] px-4 pt-3 pb-6 space-y-2 backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-200"
        >
          <div className="pb-2 border-b border-[#1E293B]/60 text-xs font-mono text-[#94A3B8]">
            NAVIGATION
          </div>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-medium text-[#F8FAFC] hover:bg-[#111927] hover:text-[#22D3EE] rounded-md transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-[#1E293B] flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full flex items-center justify-center gap-2 py-2 text-sm font-mono text-[#22D3EE] bg-[#111927] border border-[#168FFF]/40 rounded-md"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              Consulter le CV
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2 text-sm font-medium text-white bg-[#168FFF] rounded-md"
            >
              Me contacter
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
