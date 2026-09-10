import { motion } from 'motion/react';
import { Award, CheckCircle2, Clock, GraduationCap, ShieldCheck, FileCheck2 } from 'lucide-react';
import { academicSummary } from '../data/transcripts';

export function Transcripts() {
  const results = [
    {
      label: 'Année universitaire',
      value: '2024–2025',
      detail: '1re année de BUT GEII',
    },
    {
      label: 'Crédits validés',
      value: '60 ECTS',
      detail: '1re année validée',
    },
    {
      label: 'Compétence Concevoir',
      value: '12,50 / 20',
      detail: 'Moyenne de compétence',
    },
    {
      label: 'Compétence Vérifier',
      value: '14,00 / 20',
      detail: 'Moyenne de compétence',
    },
  ];

  return (
    <section id="transcripts" className="relative overflow-hidden bg-[#080B12] py-24">
      <div className="pointer-events-none absolute inset-0 bg-circuit-grid opacity-10" />
      <div className="pointer-events-none absolute left-0 top-1/3 h-96 w-96 rounded-full bg-[#168FFF]/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1E293B] bg-[#111927] px-3 py-1 text-xs font-mono text-[#22D3EE]">
              <GraduationCap className="h-3.5 w-3.5 text-[#168FFF]" aria-hidden="true" />
              <span>RÉSULTATS ACADÉMIQUES</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Résultats académiques
            </h2>
            <p className="mt-2 max-w-2xl text-base text-[#94A3B8]">
              Une synthèse volontairement concise de mes résultats officiels en BUT GEII, sans publication de documents contenant des données personnelles.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded-xl border border-[#1E293B] bg-[#0E1420] p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="text-xs">
              <div className="font-mono font-bold uppercase tracking-wider text-white">1re année validée</div>
              <div className="font-mono font-semibold text-[#22D3EE]">60 ECTS • Admission en 2e année</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-[#1E293B] bg-[#0E1420] p-6 sm:p-8"
          >
            <div className="mb-6 flex flex-col gap-3 border-b border-[#1E293B] pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-[#22D3EE]">BUT GEII • 1re année</div>
                <h3 className="mt-1 text-xl font-bold text-white">Résultats officiels 2024–2025</h3>
              </div>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-mono font-medium text-emerald-400">
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                Validé
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {results.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.06 }}
                  className="rounded-xl border border-[#1E293B] bg-[#111927] p-4"
                >
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-[#94A3B8]">{item.label}</span>
                  <strong className="mt-1.5 block text-lg font-bold text-white">{item.value}</strong>
                  <span className="mt-1 block text-xs text-[#94A3B8]">{item.detail}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#168FFF]/25 bg-[#168FFF]/5 p-4">
              <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
              <div>
                <div className="text-sm font-semibold text-white">Relevé officiel disponible sur demande</div>
                <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                  Le document complet n’est pas publié sur le site afin de protéger les données personnelles qu’il contient.
                </p>
                <a href="#contact" className="mt-2 inline-flex text-xs font-mono font-semibold text-[#22D3EE] hover:text-white">
                  Me contacter pour le relevé →
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="flex flex-col justify-between rounded-2xl border border-[#1E293B] bg-[#0E1420] p-6 sm:p-8"
          >
            <div>
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#168FFF]/30 bg-[#168FFF]/10 text-[#22D3EE]">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#94A3B8]">Situation actuelle</div>
              <h3 className="mt-2 text-xl font-bold text-white">2e année de BUT GEII — parcours ESE</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                Deuxième année en cours. Les résultats seront ajoutés uniquement après leur publication officielle par l’IUT.
              </p>
            </div>

            <div className="mt-8 space-y-3 border-t border-[#1E293B] pt-5 text-xs">
              <div className="flex items-center gap-2 text-[#94A3B8]">
                <Clock className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>Année 2026–2027 en cours</span>
              </div>
              <div className="flex items-center gap-2 text-[#94A3B8]">
                <ShieldCheck className="h-4 w-4 text-[#168FFF]" aria-hidden="true" />
                <span>{academicSummary.totalEctsValidated} à ce jour</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
