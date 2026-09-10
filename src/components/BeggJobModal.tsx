import { useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Sparkles,
  ShieldCheck,
  Users,
  Briefcase,
  FileCheck,
  Clock,
  Coins,
  LayoutDashboard,
  ArrowRight,
  HelpCircle,
  Lightbulb,
  Zap,
} from 'lucide-react';
import { beggJobData } from '../data/beggjob';
import { useAccessibleModal } from '../hooks/useAccessibleModal';

interface BeggJobModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const iconMap = {
  Users,
  Briefcase,
  FileCheck,
  Clock,
  Coins,
  LayoutDashboard,
};

export function BeggJobModal({ isOpen, onClose }: BeggJobModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  useAccessibleModal(isOpen, onClose, modalRef);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm"
          />

          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="beggjob-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 16 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 my-8 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0E1420] shadow-2xl outline-none"
          >
            <div className="flex items-center justify-between border-b border-[#1E293B] bg-[#080B12] px-5 py-4 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#168FFF]/30 bg-[#168FFF]/15 text-sm font-mono font-bold text-[#22D3EE]">
                  BJ
                </div>
                <div className="min-w-0">
                  <h3 id="beggjob-modal-title" className="text-lg font-bold tracking-tight text-white">{beggJobData.name}</h3>
                  <p className="truncate text-xs font-mono text-[#A9B6C8]">Projet entrepreneurial • Sénégal • En développement</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg bg-[#111927] p-2 text-[#94A3B8] transition-colors hover:bg-[#1E293B] hover:text-white"
                aria-label="Fermer la présentation de BËGG JOB"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-8 overflow-y-auto p-6 text-sm text-[#F8FAFC] sm:p-8">
              <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-6">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#1E293B] bg-[#111927] px-3 py-1 text-xs font-mono text-[#22D3EE]">
                    <Sparkles className="h-3.5 w-3.5 text-[#168FFF]" aria-hidden="true" />
                    <span>DÉMARCHE PRODUIT & B2B</span>
                  </div>
                  <h4 className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
                    Structurer une réponse numérique à un besoin de personnel ponctuel.
                  </h4>
                  <p className="text-sm leading-7 text-[#A9B6C8]">{beggJobData.shortDescription}</p>
                  <p className="text-sm leading-7 text-[#A9B6C8]">{beggJobData.complementaryDescription}</p>
                  <div className="rounded-xl border border-[#1E293B] border-l-4 border-l-[#168FFF] bg-[#111927] p-4 text-xs font-mono italic text-[#22D3EE]">
                    {beggJobData.slogan}
                  </div>
                </div>

                <div className="space-y-4 rounded-2xl border border-[#1E293B] bg-[#080B12] p-6 lg:col-span-6">
                  <div className="flex items-center justify-between gap-3 border-b border-[#1E293B] pb-3">
                    <span className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-white">
                      <Zap className="h-3.5 w-3.5 text-[#168FFF]" aria-hidden="true" />
                      Parcours envisagé d’une mission
                    </span>
                    <span className="rounded border border-[#168FFF]/25 bg-[#168FFF]/10 px-2 py-0.5 text-[10px] font-mono text-[#22D3EE]">CONCEPT PRODUIT</span>
                  </div>

                  {[
                    ['1', 'Expression du besoin', 'L’entreprise renseigne le profil recherché, la durée et les horaires de la mission.'],
                    ['2', 'Mise en relation', 'La plateforme rapproche le besoin des travailleurs disponibles selon les critères définis.'],
                    ['3', 'Mission & suivi', 'Les informations utiles sont regroupées : mission, contrat et heures réalisées.'],
                    ['4', 'Rémunération', 'Le travailleur retrouve clairement la rémunération prévue et les informations associées.'],
                  ].map(([step, title, description]) => (
                    <div key={step} className="flex items-start gap-3 rounded-lg border border-[#1E293B] bg-[#111927] p-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#168FFF]/30 bg-[#168FFF]/15 text-[10px] font-mono font-bold text-[#22D3EE]">{step}</span>
                      <div>
                        <div className="text-xs font-bold text-white">{title}</div>
                        <div className="mt-0.5 text-[11px] leading-5 text-[#A9B6C8]">{description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <section className="space-y-3 rounded-xl border border-[#1E293B] bg-[#111927] p-6">
                  <div className="flex items-center gap-2 text-amber-400">
                    <HelpCircle className="h-4 w-4" aria-hidden="true" />
                    <h5 className="text-xs font-mono font-bold uppercase tracking-wider">Le problème</h5>
                  </div>
                  <p className="text-xs leading-6 text-[#A9B6C8]">{beggJobData.problem.summary}</p>
                  <ul className="space-y-1.5 pt-2 text-xs text-[#D1D9E6]">
                    {beggJobData.problem.workerPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="space-y-3 rounded-xl border border-[#168FFF]/30 bg-[#168FFF]/[0.04] p-6">
                  <div className="flex items-center gap-2 text-[#22D3EE]">
                    <Lightbulb className="h-4 w-4" aria-hidden="true" />
                    <h5 className="text-xs font-mono font-bold uppercase tracking-wider">La solution conçue</h5>
                  </div>
                  <p className="text-xs leading-6 text-[#B8C4D6]">{beggJobData.solution.summary}</p>
                  <p className="text-xs leading-6 text-[#A9B6C8]">
                    La présentation décrit la vision produit et les fonctionnalités prévues. Elle ne présente pas de chiffres de traction ou de performances non vérifiés.
                  </p>
                </section>
              </div>

              <section className="space-y-4">
                <div>
                  <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-[#22D3EE]">Fonctionnalités conçues</h5>
                  <p className="mt-1 text-xs text-[#A9B6C8]">Principaux blocs fonctionnels prévus dans l’expérience BËGG JOB.</p>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {beggJobData.features.map((feature) => {
                    const Icon = iconMap[feature.iconName];
                    return (
                      <article key={feature.title} className="rounded-xl border border-[#1E293B] bg-[#111927] p-4">
                        <Icon className="h-4 w-4 text-[#168FFF]" aria-hidden="true" />
                        <h6 className="mt-3 text-xs font-bold text-white">{feature.title}</h6>
                        <p className="mt-1 text-xs leading-5 text-[#A9B6C8]">{feature.description}</p>
                      </article>
                    );
                  })}
                </div>
              </section>

              <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-xl border border-[#1E293B] bg-[#111927] p-6">
                  <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-[#22D3EE]">Mon implication</h5>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {beggJobData.roles.map((role) => (
                      <div key={role} className="flex items-start gap-2 text-xs leading-5 text-[#D1D9E6]">
                        <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#168FFF]" aria-hidden="true" />
                        <span>{role}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[#1E293B] bg-[#111927] p-6">
                  <div className="flex items-center gap-2 text-[#22D3EE]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <h5 className="text-xs font-mono font-bold uppercase tracking-wider">Valeurs du projet</h5>
                  </div>
                  <div className="mt-4 space-y-3">
                    {beggJobData.values.map((value) => (
                      <div key={value.term} className="rounded-lg border border-[#1E293B] bg-[#080B12] p-3">
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono font-bold text-[#168FFF]">{value.term}</span>
                          <span className="text-xs font-semibold text-white">{value.meaning}</span>
                        </div>
                        <p className="mt-1 text-xs leading-5 text-[#A9B6C8]">{value.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <div className="flex flex-col items-start justify-between gap-4 border-t border-[#1E293B] pt-6 sm:flex-row sm:items-center">
                <div>
                  <div className="mb-2 text-[11px] font-mono uppercase text-[#94A3B8]">Secteurs ciblés</div>
                  <div className="flex flex-wrap gap-1.5">
                    {beggJobData.sectors.map((sector) => (
                      <span key={sector} className="rounded border border-[#1E293B] bg-[#111927] px-2.5 py-1 text-xs text-[#D1D9E6]">{sector}</span>
                    ))}
                  </div>
                </div>

                <a
                  href={`mailto:ismailatra02@gmail.com?subject=${encodeURIComponent('Échange autour du projet BËGG JOB')}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#168FFF] px-5 py-2.5 text-xs font-mono font-semibold text-white transition-colors hover:bg-[#168FFF]/90 sm:w-auto"
                >
                  Échanger sur BËGG JOB
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#1E293B] bg-[#080B12] px-6 py-3.5 text-xs font-mono text-[#A9B6C8]">
              <span>BËGG JOB • projet en développement</span>
              <button onClick={onClose} className="transition-colors hover:text-white">Fermer</button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
