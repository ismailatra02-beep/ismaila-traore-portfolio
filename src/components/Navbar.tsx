import { useState, useEffect, useRef } from 'react';
import { FileText, ChevronRight } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';

interface NavbarProps {
  onOpenResume: () => void;
}

const navLinks = [
  { label: 'Accueil', href: '#hero' },
  { label: 'Projets', href: '#projects' },
  { label: 'Compétences', href: '#skills' },
  { label: 'Expériences', href: '#experiences' },
  { label: 'À propos', href: '#about' },
  { label: 'Parcours', href: '#journey' },
  { label: 'Résultats', href: '#transcripts' },
  { label: 'BËGG JOB', href: '#entrepreneurship' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenResume }: NavbarProps) {
  const [active, setActive] = useState('#hero');
  const navRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.25 });

  useEffect(() => {
    const update = () => {
      const current = [...navLinks].reverse().find(({ href }) => {
        const section = document.getElementById(href.slice(1));
        return section && section.getBoundingClientRect().top <= (headerRef.current?.offsetHeight ?? 110) + 32;
      });
      setActive(current?.href ?? '#hero');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const setOffset = () => document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
    setOffset();
    const observer = new ResizeObserver(setOffset);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      ref={headerRef}
      id="main-navbar"
      className="fixed inset-x-0 top-0 z-50 border-b border-[#1E293B]/90 bg-[#080B12]/95 shadow-lg shadow-black/25 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="group flex min-w-0 items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#168FFF]"
          id="nav-logo"
        >
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#1E293B] bg-[#111927] transition-colors group-hover:border-[#168FFF]/60">
            <span className="font-mono text-base font-bold tracking-tighter text-white transition-colors group-hover:text-[#22D3EE]">
              I<span className="text-[#168FFF]">•</span>T
            </span>
            <div className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rounded-full bg-[#168FFF] opacity-70 blur-[1px]" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="whitespace-nowrap text-sm font-semibold tracking-wide text-white sm:text-base">
                ISMAILA <span className="bg-gradient-to-r from-[#168FFF] to-[#22D3EE] bg-clip-text text-transparent">TRAORE</span>
              </span>
              <span className="hidden rounded border border-[#168FFF]/25 bg-[#168FFF]/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#22D3EE] sm:inline-flex">
                BUT GEII ESE
              </span>
            </div>
            <span className="hidden font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]/85 md:block">
              CONCEVOIR • APPRENDRE • TESTER • PROGRESSER
            </span>
          </div>
        </a>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            onClick={onOpenResume}
            id="nav-cv-button"
            className="flex items-center gap-1.5 rounded-md border border-[#168FFF]/40 bg-[#111927] px-3 py-2 font-mono text-xs font-medium text-[#22D3EE] transition-colors hover:border-[#168FFF] hover:bg-[#1E293B]"
          >
            <FileText className="h-3.5 w-3.5 text-[#168FFF]" aria-hidden="true" />
            <span>CV</span>
          </button>
          <a
            href="#contact"
            id="nav-contact-button"
            className="hidden items-center gap-1 rounded-md bg-[#168FFF] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#168FFF]/90 sm:flex"
          >
            <span>Me contacter</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="border-t border-[#1E293B]/70">
        <nav
          ref={navRef}
          aria-label="Navigation principale"
          className="portfolio-shortcuts mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-3 py-1.5 sm:gap-2 sm:px-6 lg:justify-between lg:px-8"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? 'location' : undefined}
              onClick={() => setActive(link.href)}
              className={`shrink-0 whitespace-nowrap rounded-md border px-3 py-2 text-xs font-medium transition-colors sm:text-sm ${
                active === link.href
                  ? 'border-[#168FFF]/35 bg-[#168FFF]/10 text-[#22D3EE]'
                  : 'border-transparent text-[#A9B6C8] hover:border-[#1E293B] hover:bg-[#111927] hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px origin-left bg-gradient-to-r from-[#168FFF] via-[#22D3EE] to-[#168FFF]"
        style={{ scaleX: progressScale }}
      />
    </header>
  );
}
