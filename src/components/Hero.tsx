import { ArrowRight, FileText, Cpu, Code2, Activity } from 'lucide-react';
import { motion } from 'motion/react';
import { ScopeTrace } from './ScopeTrace';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const miniIndicators = [
    {
      id: 'hardware-indicator',
      title: 'MATÉRIEL',
      desc: 'Du circuit au prototype',
      icon: Cpu,
      accent: 'text-[#168FFF]',
    },
    {
      id: 'software-indicator',
      title: 'LOGICIEL',
      desc: 'Du code au matériel',
      icon: Code2,
      accent: 'text-[#22D3EE]',
    },
    {
      id: 'systems-indicator',
      title: 'SYSTÈMES',
      desc: 'De l’idée au système',
      icon: Activity,
      accent: 'text-[#2563EB]',
    },
  ];

  const floatingTags = [
    { label: 'EMBARQUÉ', top: '12%', left: '8%' },
    { label: 'ÉLECTRONIQUE', top: '16%', right: '10%' },
    { label: 'FPGA', top: '48%', left: '4%' },
    { label: 'C', bottom: '26%', left: '10%' },
    { label: 'UART / I²C', top: '42%', right: '6%' },
    { label: 'MATÉRIEL', bottom: '16%', left: '22%' },
    { label: 'FIRMWARE', bottom: '18%', right: '12%' },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-36 pb-16 lg:pt-40 lg:pb-24 flex flex-col justify-center overflow-hidden bg-circuit-grid bg-circuit-grid-animated"
    >
      {/* Ambient background glow */}
      <div aria-hidden="true" className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none -z-10">
        <motion.div
          className="w-[600px] h-[400px] bg-[#168FFF]/10 rounded-full blur-[140px]"
          animate={{ x: [0, 32, -18, 0], y: [0, -18, 18, 0], scale: [1, 1.06, 0.98, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <div aria-hidden="true" className="absolute top-2/3 right-10 pointer-events-none -z-10">
        <motion.div
          className="w-[350px] h-[350px] bg-[#22D3EE]/5 rounded-full blur-[120px]"
          animate={{ x: [0, -26, 12, 0], y: [0, 16, -20, 0], scale: [1, 0.96, 1.05, 1] }}
          transition={{ duration: 21, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Main 50% / 50% grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & Content */}
          <div className="lg:col-span-7 flex flex-col space-y-6 lg:pr-4">
            
            {/* Engineering domain eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-[#111927]/90 border border-[#1E293B] shadow-inner"
            >
              <span className="w-2 h-2 rounded-full bg-[#168FFF] animate-pulse" />
              <span className="text-[11px] sm:text-xs font-mono tracking-widest text-[#94A3B8] uppercase">
                ÉLECTRONIQUE • SYSTÈMES EMBARQUÉS • FIRMWARE
              </span>
            </motion.div>

            {/* Very large heading: ISMAILA TRAORE */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-2"
            >
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-none">
                ISMAILA{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#168FFF] via-[#22D3EE] to-[#168FFF]">
                  TRAORE
                </span>
              </h1>

              {/* Subtitle strictly matching student status */}
              <div className="pt-2">
                <p className="text-xl sm:text-2xl font-semibold text-[#F8FAFC]">
                  Étudiant en BUT GEII
                </p>
                <p className="text-base sm:text-lg font-medium text-[#22D3EE]">
                  Électronique & Systèmes Embarqués (parcours ESE)
                </p>
              </div>
            </motion.div>

            {/* Short authentic presentation */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl font-normal"
            >
              Je conçois et développe des systèmes électroniques et embarqués, du prototype matériel au logiciel, avec un intérêt particulier pour l’interaction entre le firmware et le matériel.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              {/* Primary CTA: Voir mes projets */}
              <a
                href="#projects"
                id="hero-cta-projects"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#168FFF] hover:bg-[#168FFF]/90 rounded-lg shadow-lg glow-electric transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Voir mes projets</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              {/* Secondary CTA: Consulter le CV */}
              <button
                onClick={onOpenResume}
                id="hero-cta-resume"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] bg-transparent hover:bg-[#111927] border border-[#168FFF]/60 hover:border-[#168FFF] rounded-lg transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <FileText className="w-4 h-4 text-[#168FFF]" aria-hidden="true" />
                <span>Consulter mon CV</span>
              </button>
            </motion.div>

            {/* Status availability badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-2 space-y-2 text-xs font-mono text-[#94A3B8]"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 shrink-0 rounded-full bg-emerald-400" />
                <span>Recherche d’une alternance dès septembre 2027 • cycle ingénieur ou BUT3</span>
              </div>
              <ul className="flex flex-wrap gap-2 pl-4" aria-label="Modalités de l’alternance">
                <li className="rounded-full border border-[#1E293B] bg-[#111927] px-3 py-1">BUT3 : 2 sem. entreprise / 2 sem. IUT</li>
                <li className="rounded-full border border-[#1E293B] bg-[#111927] px-3 py-1">Mobilité : toute la France</li>
                <li className="rounded-full border border-[#1E293B] bg-[#111927] px-3 py-1">Permis B</li>
              </ul>
            </motion.div>
          </div>

          {/* Right Column: High-End Electronics Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Visual Frame */}
            <div className="relative w-full max-w-[540px] aspect-square sm:aspect-[4/3] lg:aspect-square rounded-2xl bg-[#0E1420] border border-[#1E293B] overflow-hidden shadow-2xl group">
              
              {/* Embedded Circuit image */}
              <img
                src="/images/hero-pcb.webp"
                alt="Circuit imprimé et microcontrôleur haute technologie"
                referrerPolicy="no-referrer"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-center opacity-85 group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Dark vignette gradient overlay to blend into canvas */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080B12] via-transparent to-[#080B12]/60" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#080B12]/80 via-transparent to-[#080B12]/60" />

              {/* Interactive subtle circuit SVG lines with animated pulse */}
              <svg
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
                viewBox="0 0 400 400"
                fill="none"
              >
                {/* Horizontal & vertical bus lines */}
                <path
                  d="M 20 80 L 120 80 L 160 120 L 240 120 L 280 80 L 380 80"
                  stroke="#168FFF"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                  className="circuit-flow"
                />
                <path
                  d="M 50 320 L 140 320 L 180 280 L 260 280 L 300 320 L 370 320"
                  stroke="#22D3EE"
                  strokeWidth="1"
                  strokeDasharray="6 3"
                  className="circuit-flow circuit-flow-slow"
                />
                <circle cx="160" cy="120" r="3.5" fill="#22D3EE" />
                <circle cx="240" cy="120" r="3.5" fill="#168FFF" />
                <circle cx="180" cy="280" r="3.5" fill="#168FFF" />
                <circle cx="260" cy="280" r="3.5" fill="#22D3EE" />
              </svg>

              {/* Center Microcontroller Silicon badge overlay */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <motion.div
                  className="p-4 rounded-xl bg-[#080B12]/85 border border-[#168FFF]/50 backdrop-blur-md text-center shadow-xl"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                >
                <div className="font-mono text-[10px] tracking-widest text-[#22D3EE] uppercase font-semibold">
                  CONCEPTION • CIRCUITS
                </div>
                <div className="text-xs font-mono font-bold text-white tracking-wider my-0.5">
                  SYSTÈMES • TESTS
                </div>
                <div className="flex items-center justify-center gap-1.5 text-[9px] font-mono text-[#94A3B8]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#168FFF] animate-ping" />
                  <span>STM32 • FPGA • VHDL</span>
                </div>
                </motion.div>
              </div>

              {/* Floating technical labels requested */}
              {floatingTags.map((tag, idx) => (
                <motion.div
                  key={tag.label}
                  style={{
                    top: tag.top,
                    bottom: tag.bottom,
                    left: tag.left,
                    right: tag.right,
                  }}
                  className="absolute px-2.5 py-1 rounded-md bg-[#080B12]/90 border border-[#1E293B] hover:border-[#168FFF] text-[10px] font-mono font-medium text-[#94A3B8] hover:text-[#22D3EE] backdrop-blur-sm shadow-md transition-colors duration-200 cursor-default select-none"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 4.5 + (idx % 3) * 0.6, repeat: Infinity, ease: 'easeInOut', delay: idx * 0.22 }}
                >
                  {tag.label}
                </motion.div>
              ))}

              {/* Ambient micro-text badges in corners */}
              <div className="absolute top-3 right-3 text-right text-[9px] font-mono text-[#94A3B8]/80 leading-tight">
                ÉLECTRONIQUE<br />& EMBARQUÉ
              </div>
              <div className="absolute bottom-3 right-3 text-right text-[9px] font-mono text-[#94A3B8]/80 leading-tight">
                CONCEVOIR • TESTER<br />AMÉLIORER • RÉPÉTER
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mini Indicators Section (Hardware, Software, Systems) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-14"
        >
          <div className="mb-6">
            <ScopeTrace />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {miniIndicators.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  id={item.id}
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#0E1420]/80 hover:bg-[#111927] border border-[#1E293B] hover:border-[#168FFF]/40 transition-all duration-200 group"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#111927] border border-[#1E293B] flex items-center justify-center shrink-0 group-hover:border-[#168FFF]/50 transition-colors">
                    <Icon className={`w-6 h-6 ${item.accent}`} />
                  </div>
                  <div>
                    <p className="text-sm font-bold font-mono text-white tracking-wider">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#94A3B8] font-medium">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
