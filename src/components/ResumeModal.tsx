import { useRef } from 'react';
import { X, Printer, Mail, MapPin, Cpu } from 'lucide-react';
import { profileInfo } from '../data/journey';
import { skillsData } from '../data/skills';
import { projectsData } from '../data/projects';
import { useAccessibleModal } from '../hooks/useAccessibleModal';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  useAccessibleModal(isOpen, onClose, modalRef);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/85 p-3 backdrop-blur-md sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        tabIndex={-1}
        className="relative my-auto flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#168FFF]/50 bg-[#0E1420] shadow-2xl outline-none"
      >
        <div className="flex items-center justify-between border-b border-[#1E293B] bg-[#080B12] px-5 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#168FFF]" />
            <div className="min-w-0">
              <h2 id="resume-modal-title" className="truncate text-sm font-mono font-bold tracking-wider text-white">
                APERÇU DU CV • ISMAILA TRAORE
              </h2>
              <p className="mt-0.5 text-[10px] font-mono text-[#94A3B8]">Version web synthétique</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#111927] px-3 py-1.5 text-xs font-mono text-[#F8FAFC] transition-colors hover:bg-[#1E293B]"
              title="Imprimer cette synthèse"
            >
              <Printer className="h-3.5 w-3.5 text-[#168FFF]" aria-hidden="true" />
              <span className="hidden sm:inline">Imprimer</span>
            </button>
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-[#94A3B8] transition-colors hover:bg-[#111927] hover:text-white"
              aria-label="Fermer l’aperçu du CV"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="space-y-8 overflow-y-auto bg-[#080B12]/60 p-6 text-[#F8FAFC] sm:p-10">
          <header className="flex flex-col items-start justify-between gap-4 border-b border-[#1E293B] pb-6 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white">
                ISMAILA <span className="text-[#168FFF]">TRAORE</span>
              </h1>
              <p className="mt-1 text-base font-medium text-[#22D3EE] sm:text-lg">
                Étudiant en 2e année de BUT GEII — parcours ESE
              </p>
              <p className="mt-1 text-xs font-mono text-[#A9B6C8]">
                Électronique • systèmes embarqués • programmation • VHDL
              </p>
            </div>

            <div className="space-y-1 text-xs font-mono text-[#A9B6C8]">
              <div className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-[#168FFF]" aria-hidden="true" />
                <a href={`mailto:${profileInfo.email}`} className="transition-colors hover:text-white">{profileInfo.email}</a>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                <span>France</span>
              </div>
            </div>
          </header>

          <section className="space-y-3" aria-labelledby="cv-formation">
            <h3 id="cv-formation" className="text-xs font-mono font-bold uppercase tracking-widest text-[#168FFF]">FORMATION</h3>
            <div className="grid gap-3">
              <article className="rounded-xl border border-[#168FFF]/40 bg-[#111927] p-4">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h4 className="text-sm font-bold text-white">BUT Génie Électrique et Informatique Industrielle — 2e année en cours</h4>
                    <p className="text-xs font-mono text-[#22D3EE]">Parcours ESE — Électronique et Systèmes Embarqués</p>
                    <p className="mt-1 text-xs text-[#A9B6C8]">IUT d’Évry Val d’Essonne</p>
                  </div>
                  <span className="text-xs font-mono text-[#A9B6C8]">2025–2027 • En cours</span>
                </div>
              </article>
              <article className="rounded-xl border border-[#1E293B] bg-[#111927] p-4">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h4 className="text-sm font-bold text-white">1re année de BUT Génie Électrique et Informatique Industrielle</h4>
                    <p className="text-xs text-[#A9B6C8]">IUT du Havre — année validée, 60 ECTS</p>
                  </div>
                  <span className="text-xs font-mono text-[#A9B6C8]">2024–2025 • Année validée</span>
                </div>
              </article>
            </div>
          </section>

          <section className="space-y-3" aria-labelledby="cv-projects">
            <h3 id="cv-projects" className="text-xs font-mono font-bold uppercase tracking-widest text-[#168FFF]">PROJETS SÉLECTIONNÉS</h3>
            <div className="space-y-3">
              {projectsData.map((project) => (
                <article key={project.id} className="rounded-xl border border-[#1E293B] bg-[#111927] p-4">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <h4 className="text-sm font-bold text-white">{project.title}</h4>
                    <span className="text-[11px] font-mono text-[#A9B6C8]">{project.technologies.slice(0, 4).join(' • ')}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-5 text-[#A9B6C8]">{project.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-3" aria-labelledby="cv-skills">
            <h3 id="cv-skills" className="text-xs font-mono font-bold uppercase tracking-widest text-[#168FFF]">COMPÉTENCES TECHNIQUES</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {skillsData.map((category) => (
                <article key={category.id} className="rounded-lg border border-[#1E293B] bg-[#111927] p-3">
                  <h4 className="mb-1 text-xs font-bold text-[#22D3EE]">{category.title}</h4>
                  <p className="text-[11px] leading-5 text-[#A9B6C8]">{category.skills.join(' • ')}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="flex items-start gap-3 rounded-xl border border-[#168FFF]/40 bg-[#080B12] p-4" aria-labelledby="cv-objective">
            <Cpu className="mt-0.5 h-5 w-5 shrink-0 text-[#168FFF]" aria-hidden="true" />
            <div>
              <h3 id="cv-objective" className="text-xs font-mono font-bold uppercase text-white">OBJECTIF</h3>
              <p className="mt-1 text-xs leading-5 text-[#A9B6C8]">
                Recherche d’une alternance à partir de septembre 2027 dans les domaines de l’électronique, de l’électrotechnique ou de l’informatique industrielle, avec un intérêt particulier pour les systèmes embarqués.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
