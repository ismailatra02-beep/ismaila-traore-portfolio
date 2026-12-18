import { motion } from 'motion/react';
import { BriefcaseBusiness, CalendarDays, CheckCircle2, Clock3 } from 'lucide-react';
import { professionalExperiences } from '../data/experiences';

export function ProfessionalExperiences() {
  return (
    <section id="experiences" className="relative overflow-hidden border-y border-[#1E293B]/70 bg-[#0E1420]/65 py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-circuit-grid opacity-15" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="mb-2 flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-[#22D3EE]">
            <BriefcaseBusiness aria-hidden="true" className="h-4 w-4" />
            Parcours en entreprise
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">EXPÉRIENCES PROFESSIONNELLES</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#A9B6C8]">
            Expériences de terrain et mise en application des compétences en génie électrique.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {professionalExperiences.map((experience, idx) => (
            <motion.article
              key={experience.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="flex h-full flex-col rounded-2xl border border-[#1E293B] bg-[#111927] p-5 transition-colors hover:border-[#168FFF]/50 sm:p-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#1E293B] bg-white p-1.5">
                    <img
                      src={experience.logo}
                      alt={`Logo ${experience.company.split(' ')[0]}`}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white sm:text-xl">{experience.company}</h3>
                    <p className="mt-1 text-sm leading-5 text-[#A9B6C8]">{experience.role}</p>
                  </div>
                </div>
                <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-mono ${
                  experience.upcoming ? 'border-amber-400/30 bg-amber-400/5 text-amber-300' : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                }`}>
                  {experience.upcoming ? <Clock3 className="h-3.5 w-3.5" aria-hidden="true" /> : <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
                  {experience.status}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs font-mono text-[#22D3EE]">
                <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{experience.date}</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-[#94A3B8]">{experience.domain}</p>

              <div className="mb-5 mt-5 border-t border-[#263447] pt-5">
                <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#A9B6C8]">
                  {experience.upcoming ? 'Missions envisagées' : 'Missions réalisées'}
                </h4>
                <ul className="space-y-3">
                  {experience.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5 text-sm leading-6 text-[#D1D9E6]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto flex flex-wrap gap-2 border-t border-[#263447] pt-4">
                {experience.technologies.map((technology) => (
                  <span key={technology} className="rounded border border-[#263447] bg-[#080B12] px-2.5 py-1 text-[11px] font-mono text-[#A9B6C8]">
                    {technology}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
