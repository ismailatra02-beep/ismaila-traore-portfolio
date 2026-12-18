import { motion } from 'motion/react';
import { CheckCircle2, FileCheck2, GraduationCap, Sparkles } from 'lucide-react';
import { journeyMilestones, journeyOptions } from '../data/journey';
import type { JourneyMilestone } from '../types';

const milestoneTags: Record<string, string[]> = {
  '2023': ['Bac technique T2'],
  '2023–2024': ['BTS', 'Électrotechnique'],
  '2025–2026': ['Électronique', 'Automatisme', 'C', 'Métrologie'],
  '2026–2027': ['STM32', 'VHDL', 'UART / I²C', 'Systèmes embarqués'],
  '2027–2028': ['12 mois', 'Alternance', 'BUT3'],
  '2027–2030': ['36 mois', 'Apprentissage', 'Cycle ingénieur'],
};

function MilestoneCard({ milestone }: { milestone: JourneyMilestone }) {
  const isCurrent = milestone.status === 'En cours';
  const isValidated = milestone.status === 'Validé';
  const isFuture = milestone.isFuture;
  return (
    <article
      className={`relative flex h-full flex-col rounded-2xl border p-6 transition-all duration-300 sm:p-7 ${
        isCurrent
          ? 'border-[#168FFF] bg-[#111927] shadow-xl shadow-[#168FFF]/10'
          : isFuture
            ? 'border-[#22D3EE]/35 bg-[#0E1420] hover:border-[#22D3EE]/70'
            : 'border-[#1E293B] bg-[#0E1420] hover:border-[#168FFF]/60'
      }`}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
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
      <div className="mt-auto">
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#1E293B]/70 pt-3">
          {milestoneTags[milestone.year]?.map((tag) => (
            <span key={tag} className="rounded border border-[#1E293B] bg-[#080B12] px-2 py-0.5 text-[10px] font-mono text-[#A9B6C8]">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function Journey() {
  const pastMilestones = journeyMilestones.filter((milestone) => milestone.status !== 'En cours');
  const currentMilestone = journeyMilestones.find((milestone) => milestone.status === 'En cours');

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
              Mon parcours de formation et les deux voies envisagées après le BUT2.
            </p>
          </div>
          <div className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
            <span className="text-[#168FFF]">PARCOURS.</span> PROGRESSION.
          </div>
        </div>

        <div className="relative mx-auto max-w-5xl">
          <div className="relative space-y-12 sm:space-y-16">
            <div aria-hidden="true" className="absolute bottom-0 left-5 top-4 w-[2px] -translate-x-1/2 bg-[#168FFF]/60 sm:left-1/2" />
            {pastMilestones.map((milestone, idx) => {
              const isEven = idx % 2 === 0;
              const isValidated = milestone.status === 'Validé';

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
                    {isValidated ? <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" /> : <GraduationCap className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />}
                  </div>
                  <div className="hidden sm:block sm:w-1/2" />
                  <div className={`w-full pl-12 sm:w-1/2 sm:pl-0 ${isEven ? 'sm:pr-12' : 'sm:pl-12'}`}>
                    <MilestoneCard milestone={milestone} />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {currentMilestone && (
            <>
              {/* Join the chronological spine to the central, current BUT2 card. */}
              <div aria-hidden="true" className="relative h-12">
                <div className="absolute left-5 top-0 h-6 w-[2px] -translate-x-1/2 bg-[#168FFF]/60 sm:hidden" />
                <div className="absolute left-5 right-1/2 top-6 h-[2px] bg-[#168FFF]/60 sm:hidden" />
                <div className="absolute bottom-0 left-1/2 top-6 w-[2px] -translate-x-1/2 bg-[#168FFF]/60 sm:top-0" />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="relative mx-auto max-w-2xl pt-12"
              >
                <div aria-hidden="true" className="absolute left-1/2 top-0 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#168FFF] bg-[#080B12] shadow-lg shadow-[#168FFF]/20">
                  <span className="h-3 w-3 animate-pulse rounded-full bg-[#22D3EE] shadow-[0_0_8px_#22D3EE]" />
                </div>
                <div aria-hidden="true" className="absolute left-1/2 top-10 h-2 w-[2px] -translate-x-1/2 bg-[#22D3EE]" />
                <MilestoneCard milestone={currentMilestone} />
              </motion.div>

              {/* Both routes start from the same BUT2 milestone, not from each other. */}
              <div role="group" aria-label="Deux voies de poursuite d’études possibles dès septembre 2027" className="relative">
                <div aria-hidden="true" className="mx-auto h-8 w-[2px] bg-[#22D3EE]/75" />
                <h3 className="mx-auto w-fit rounded-full border border-[#168FFF]/40 bg-[#111927] px-4 py-2 text-center text-xs font-semibold tracking-wide text-[#22D3EE] sm:text-sm">
                  Deux voies possibles · Septembre 2027
                </h3>
                <div aria-hidden="true" className="mx-auto h-7 w-[2px] bg-[#22D3EE]/75" />
                <div className="relative grid grid-cols-1 md:grid-cols-2">
                  <div aria-hidden="true" className="absolute left-4 right-1/2 top-0 h-[2px] bg-[#22D3EE]/75 md:left-1/4 md:right-1/4" />
                  {journeyOptions.map((option, idx) => (
                    <motion.div
                      key={option.title}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      className={`relative pl-10 pt-4 md:px-4 md:pt-10 ${idx === 0 ? 'pb-6 md:pb-0' : ''}`}
                    >
                      <div aria-hidden="true" className={`absolute left-4 top-0 w-[2px] bg-[#22D3EE]/75 md:hidden ${idx === 0 ? 'bottom-0' : 'h-9'}`} />
                      <div aria-hidden="true" className="absolute left-4 top-9 h-[2px] w-6 bg-[#22D3EE]/75 md:hidden" />
                      <div aria-hidden="true" className="absolute left-1/2 top-0 hidden h-10 w-[2px] -translate-x-1/2 bg-[#22D3EE]/75 md:block" />
                      <MilestoneCard milestone={option} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Academic results, merged here from the former "Résultats" section */}
        <div className="mx-auto mt-14 flex max-w-3xl items-start gap-3 rounded-xl border border-[#168FFF]/25 bg-[#168FFF]/5 p-4 sm:p-5">
          <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
          <div>
            <div className="text-sm font-semibold text-white">Résultats : BUT1 validé (60 ECTS) • relevé officiel disponible sur demande</div>
            <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
              Le relevé n’est pas publié sur le site pour protéger les données personnelles qu’il contient. Les résultats de 2e année
              seront ajoutés après leur publication officielle par l’IUT.
            </p>
            <a href="#contact" className="mt-2 inline-flex text-xs font-mono font-semibold text-[#22D3EE] hover:text-white">
              Me contacter pour le relevé →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
