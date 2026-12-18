import { motion } from 'motion/react';
import { CheckCircle2, Compass, GraduationCap, Sparkles } from 'lucide-react';
import { journeyMilestones } from '../data/journey';

const milestoneTags: Record<string, string[]> = {
  '2023': ['Électronique', 'Électrotechnique', 'Automatisme'],
  '2023–2024': ['Électrotechnique', 'Installations électriques'],
  '2025–2026': ['Électronique', 'Automatisme', 'C', 'Métrologie'],
  '2026–2027': ['STM32', 'VHDL', 'UART / I²C / SPI', 'Systèmes embarqués'],
  '2027–2028': ['3e année', 'Alternance', 'Industrie'],
  'Après le BUT': ['Cursus ingénieur', 'Électronique', 'Embarqué'],
};

export function Journey() {
  return (
    <section id="journey" className="relative overflow-hidden border-t border-[#1E293B]/70 bg-[#0E1420]/70 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#22D3EE]" />
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#168FFF]">PARCOURS</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">FORMATION & OBJECTIFS</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#A9B6C8]">
              Une chronologie volontairement simple : formation validée, année en cours et prochaines étapes visées.
            </p>
          </div>
          <div className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
            <span className="text-[#168FFF]">PARCOURS.</span> PROGRESSION.
          </div>
        </div>

        <div className="relative mx-auto max-w-5xl">
          <div className="absolute bottom-4 left-5 top-4 w-[2px] bg-[#1E293B] sm:left-1/2 sm:-translate-x-1/2" />
          <div aria-hidden="true" className="absolute bottom-4 left-5 top-4 w-[2px] sm:left-1/2 sm:-translate-x-1/2">
            <motion.div
              className="h-full w-full origin-top bg-gradient-to-b from-[#168FFF] via-[#22D3EE] to-[#168FFF]/30"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.15, ease: 'easeOut' }}
            />
          </div>

          <div className="space-y-12 sm:space-y-16">
            {journeyMilestones.map((milestone, idx) => {
              const isEven = idx % 2 === 0;
              const isCurrent = milestone.status === 'En cours';
              const isValidated = milestone.status === 'Validé';
              const isFuture = milestone.isFuture;

              return (
                <motion.div
                  key={`${milestone.year}-${milestone.title}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className={`relative flex flex-col items-start sm:flex-row ${isEven ? 'sm:flex-row-reverse' : ''}`}
                >
                  <div className="absolute left-5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#168FFF] bg-[#080B12] shadow-lg shadow-[#168FFF]/20 sm:left-1/2">
                    {isValidated && <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />}
                    {isCurrent && <span className="h-3 w-3 rounded-full bg-[#22D3EE] shadow-[0_0_8px_#22D3EE] animate-pulse" />}
                    {isFuture && <Compass className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />}
                  </div>

                  <div className="hidden sm:block sm:w-1/2" />

                  <div className={`w-full pl-12 sm:w-1/2 sm:pl-0 ${isEven ? 'sm:pr-12' : 'sm:pl-12'}`}>
                    <article
                      className={`relative rounded-2xl border p-6 transition-all duration-300 sm:p-7 ${
                        isCurrent
                          ? 'border-[#168FFF] bg-[#111927] shadow-xl shadow-[#168FFF]/10'
                          : isFuture
                            ? 'border-[#22D3EE]/35 bg-[#0E1420]'
                            : 'border-[#1E293B] bg-[#0E1420] hover:border-[#168FFF]/60'
                      }`}
                    >
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="rounded-md border border-[#168FFF]/30 bg-[#080B12] px-3 py-1 text-xs font-mono font-bold text-[#22D3EE]">
                          {milestone.year}
                        </span>
                        {milestone.status && (
                          <span
                            className={`flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-mono ${
                              isValidated
                                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                                : isCurrent
                                  ? 'border-[#168FFF]/30 bg-[#168FFF]/15 font-semibold text-[#22D3EE]'
                                  : 'border-[#22D3EE]/25 bg-[#22D3EE]/5 text-[#B8C4D6]'
                            }`}
                          >
                            {isValidated && <CheckCircle2 className="h-3 w-3" aria-hidden="true" />}
                            {isFuture && <Sparkles className="h-3 w-3" aria-hidden="true" />}
                            <span>{milestone.status}</span>
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-extrabold tracking-tight text-white">{milestone.title}</h3>
                      <div className="mt-1 flex items-start gap-1.5 text-xs font-mono leading-5 text-[#168FFF]">
                        <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                        <span>{milestone.institution}</span>
                      </div>
                      <p className="mb-4 mt-3.5 text-sm leading-6 text-[#B8C4D6]">{milestone.description}</p>

                      <div className="space-y-2 border-t border-[#1E293B] pt-3">
                        {milestone.keyLearnings.map((item) => (
                          <div key={item} className="flex items-start gap-2.5 text-xs leading-5 text-[#D1D9E6]">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#1E293B]/70 pt-3">
                        {milestoneTags[milestone.year]?.map((tag) => (
                          <span key={tag} className="rounded border border-[#1E293B] bg-[#080B12] px-2 py-0.5 text-[10px] font-mono text-[#A9B6C8]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </article>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
