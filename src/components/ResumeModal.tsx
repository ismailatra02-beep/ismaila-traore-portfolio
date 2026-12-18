import { useRef, useState } from 'react';
import {
  BriefcaseBusiness,
  Download,
  ExternalLink,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Phone,
  Target,
  Wrench,
  X,
} from 'lucide-react';
import { profileInfo } from '../data/journey';
import { resumeData, resumeVersionOrder, resumeVersions, type ResumeVersionId } from '../data/resume';
import { useAccessibleModal } from '../hooks/useAccessibleModal';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [versionId, setVersionId] = useState<ResumeVersionId>('but3');
  const version = resumeVersions[versionId];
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
        className="relative my-auto flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#168FFF]/50 bg-[#0E1420] shadow-2xl outline-none"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#1E293B] bg-[#080B12] px-4 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#168FFF]" />
            <div className="min-w-0">
              <h2 id="resume-modal-title" className="truncate text-sm font-mono font-bold tracking-wider text-white">
                CV • ISMAILA TRAORE
              </h2>
              <p className="mt-0.5 text-[10px] font-mono text-[#94A3B8]">
                {version.summary}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={version.pdfUrl}
              download={version.fileName}
              className="hidden items-center gap-1.5 rounded-lg bg-[#168FFF] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#168FFF]/90 sm:flex"
              aria-label="Télécharger le CV au format PDF"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Télécharger PDF
            </a>
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-[#94A3B8] transition-colors hover:bg-[#111927] hover:text-white"
              aria-label="Fermer le CV"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto bg-[#080B12]/60">
          <div className="mx-auto max-w-4xl space-y-7 p-5 text-[#F8FAFC] sm:p-8 lg:p-10">
            <div role="group" aria-label="Choisir la version du CV" className="flex flex-wrap gap-2">
              {resumeVersionOrder.map((id) => {
                const item = resumeVersions[id];
                const isActive = id === versionId;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setVersionId(id)}
                    aria-pressed={isActive}
                    className={`rounded-lg border px-4 py-2 text-xs font-mono font-semibold transition-colors ${
                      isActive
                        ? 'border-[#168FFF] bg-[#168FFF] text-white'
                        : 'border-[#1E293B] bg-[#111927] text-[#A9B6C8] hover:border-[#168FFF]/60 hover:text-white'
                    }`}
                  >
                    {item.label} • {item.rhythm.split(' • ')[0]}
                  </button>
                );
              })}
            </div>
            <header className="grid gap-5 border-b border-[#1E293B] pb-6 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="mb-2 text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
                  {version.headline}
                </p>
                <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  ISMAILA <span className="text-[#168FFF]">TRAORE</span>
                </h1>
                <p className="mt-2 text-sm font-medium leading-6 text-[#CBD5E1]">
                  {resumeData.domains.join(' • ')}
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-mono text-[#A9B6C8]">
                  <span className="rounded-full border border-[#1E293B] bg-[#111927] px-3 py-1">{version.rhythm}</span>
                  <span className="rounded-full border border-[#1E293B] bg-[#111927] px-3 py-1">Mobilité : {resumeData.mobility}</span>
                  <span className="rounded-full border border-[#1E293B] bg-[#111927] px-3 py-1">{resumeData.permit}</span>
                </div>
              </div>

              <div className="space-y-1.5 text-xs font-mono text-[#A9B6C8]">
                <a href={`tel:${resumeData.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 transition-colors hover:text-white">
                  <Phone className="h-3.5 w-3.5 text-[#168FFF]" aria-hidden="true" />
                  {resumeData.phone}
                </a>
                <a href={`mailto:${profileInfo.email}`} className="flex items-center gap-2 transition-colors hover:text-white">
                  <Mail className="h-3.5 w-3.5 text-[#168FFF]" aria-hidden="true" />
                  {profileInfo.email}
                </a>
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                  <span>{resumeData.location}</span>
                </div>
              </div>
            </header>

            <section aria-labelledby="cv-profile">
              <div className="mb-3 flex items-center gap-2">
                <Target className="h-4 w-4 text-[#168FFF]" aria-hidden="true" />
                <h3 id="cv-profile" className="text-xs font-mono font-bold uppercase tracking-widest text-[#168FFF]">Profil</h3>
              </div>
              <p className="text-sm leading-7 text-[#CBD5E1]">{version.profile}</p>
            </section>

            <section aria-labelledby="cv-links">
              <div className="mb-3 flex items-center gap-2">
                <ExternalLink className="h-4 w-4 text-[#168FFF]" aria-hidden="true" />
                <h3 id="cv-links" className="text-xs font-mono font-bold uppercase tracking-widest text-[#168FFF]">Liens professionnels</h3>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href={resumeData.portfolio}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#1E293B] bg-[#111927] p-4 text-xs text-[#CBD5E1] transition-colors hover:border-[#168FFF]/60 hover:text-white"
                >
                  <span><strong className="text-white">Portfolio</strong><br /><span className="font-mono text-[11px] text-[#A9B6C8]">ismaila-traore.vercel.app</span></span>
                  <ExternalLink className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                </a>
                <a
                  href={profileInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#1E293B] bg-[#111927] p-4 text-xs text-[#CBD5E1] transition-colors hover:border-[#168FFF]/60 hover:text-white"
                >
                  <span><strong className="text-white">LinkedIn</strong><br /><span className="font-mono text-[11px] text-[#A9B6C8]">in/ismaila-traore-3658b72b9</span></span>
                  <ExternalLink className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                </a>
              </div>
            </section>

            <section aria-labelledby="cv-skills">
              <div className="mb-3 flex items-center gap-2">
                <Wrench className="h-4 w-4 text-[#168FFF]" aria-hidden="true" />
                <h3 id="cv-skills" className="text-xs font-mono font-bold uppercase tracking-widest text-[#168FFF]">Compétences techniques</h3>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {resumeData.skills.map((skill) => (
                  <article key={skill.label} className="rounded-xl border border-[#1E293B] bg-[#111927] p-4">
                    <h4 className="text-xs font-bold text-[#22D3EE]">{skill.label}</h4>
                    <p className="mt-1.5 text-xs leading-5 text-[#A9B6C8]">{skill.value}</p>
                  </article>
                ))}
              </div>
            </section>

            <section aria-labelledby="cv-experience">
              <div className="mb-3 flex items-center gap-2">
                <BriefcaseBusiness className="h-4 w-4 text-[#168FFF]" aria-hidden="true" />
                <h3 id="cv-experience" className="text-xs font-mono font-bold uppercase tracking-widest text-[#168FFF]">Expériences professionnelles</h3>
              </div>
              <div className="space-y-3">
                {resumeData.experiences.map((experience) => (
                  <article key={experience.company} className="rounded-xl border border-[#1E293B] bg-[#111927] p-4 sm:p-5">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div>
                        <h4 className="text-sm font-bold text-white">{experience.company}</h4>
                        <p className="mt-0.5 text-xs italic text-[#22D3EE]">{experience.role}</p>
                      </div>
                      <span className="text-[11px] font-mono text-[#A9B6C8]">{experience.date}</span>
                    </div>
                    <ul className="mt-3 space-y-1.5 text-xs leading-5 text-[#A9B6C8]">
                      {experience.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#168FFF]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section aria-labelledby="cv-projects">
              <div className="mb-3 flex items-center gap-2">
                <Target className="h-4 w-4 text-[#168FFF]" aria-hidden="true" />
                <h3 id="cv-projects" className="text-xs font-mono font-bold uppercase tracking-widest text-[#168FFF]">Projets techniques du CV</h3>
              </div>
              <div className="grid gap-3 lg:grid-cols-3">
                {resumeData.projects.map((project) => (
                  <article key={project.title} className="rounded-xl border border-[#1E293B] bg-[#111927] p-4">
                    <h4 className="text-sm font-bold leading-5 text-white">{project.title}</h4>
                    <p className="mt-2 text-xs leading-5 text-[#A9B6C8]">{project.detail}</p>
                  </article>
                ))}
              </div>
            </section>

            <section aria-labelledby="cv-formation">
              <div className="mb-3 flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-[#168FFF]" aria-hidden="true" />
                <h3 id="cv-formation" className="text-xs font-mono font-bold uppercase tracking-widest text-[#168FFF]">Formation</h3>
              </div>
              <div className="space-y-3">
                {resumeData.education.map((item) => (
                  <article key={`${item.period}-${item.institution}`} className="grid gap-2 rounded-xl border border-[#1E293B] bg-[#111927] p-4 sm:grid-cols-[110px_1fr]">
                    <span className="text-xs font-mono font-semibold text-[#22D3EE]">{item.period}</span>
                    <div>
                      <h4 className="text-sm font-bold text-white">{item.institution}</h4>
                      <p className="mt-1 text-xs leading-5 text-[#A9B6C8]">{item.detail}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <div className="grid gap-3 md:grid-cols-2">
              <section className="rounded-xl border border-[#1E293B] bg-[#111927] p-4" aria-labelledby="cv-languages">
                <div className="mb-3 flex items-center gap-2">
                  <Languages className="h-4 w-4 text-[#168FFF]" aria-hidden="true" />
                  <h3 id="cv-languages" className="text-xs font-mono font-bold uppercase tracking-widest text-[#168FFF]">Langues</h3>
                </div>
                <ul className="space-y-1.5 text-xs leading-5 text-[#A9B6C8]">
                  {resumeData.languages.map((language) => <li key={language}>{language}</li>)}
                </ul>
              </section>

              <section className="rounded-xl border border-[#1E293B] bg-[#111927] p-4" aria-labelledby="cv-interests">
                <div className="mb-3 flex items-center gap-2">
                  <Target className="h-4 w-4 text-[#168FFF]" aria-hidden="true" />
                  <h3 id="cv-interests" className="text-xs font-mono font-bold uppercase tracking-widest text-[#168FFF]">Centres d’intérêt</h3>
                </div>
                <ul className="space-y-1.5 text-xs leading-5 text-[#A9B6C8]">
                  {resumeData.interests.map((interest) => <li key={interest}>{interest}</li>)}
                </ul>
              </section>
            </div>

            <section className="rounded-2xl border border-[#168FFF]/40 bg-[#0E1420] p-4 sm:p-5" aria-label="Actions CV">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-sm font-bold text-white">{version.label} au format PDF</h3>
                  <p className="mt-1 text-xs text-[#A9B6C8]">{version.summary}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={version.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#168FFF]/50 bg-[#111927] px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#168FFF]"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                    Ouvrir le PDF
                  </a>
                  <a
                    href={version.pdfUrl}
                    download={version.fileName}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#168FFF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#168FFF]/90"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Télécharger le CV
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
