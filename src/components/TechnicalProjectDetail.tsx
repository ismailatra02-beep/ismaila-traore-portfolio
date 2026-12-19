import { type ReactNode, useState } from 'react';
import {
  X,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Wrench,
  Target,
  UserRound,
  Lightbulb,
  ChevronRight,
  Github,
  ExternalLink,
  CircleDot,
  PlayCircle,
  ChevronLeft,
  Link2,
  Check
} from 'lucide-react';
import { Project } from '../types';

interface ProjectNavigation {
  previous: Project;
  next: Project;
  onNavigate: (project: Project) => void;
  position: number;
  total: number;
}

interface TechnicalProjectDetailProps {
  project: Project;
  onClose: () => void;
  navigation?: ProjectNavigation;
}

export function TechnicalProjectDetail({ project, onClose, navigation }: TechnicalProjectDetailProps) {
  const study = project.caseStudy;
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#projet-${project.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Lien du projet :', url);
    }
  };

  if (!study) return null;

  return (
    <article
      className="relative w-full max-w-6xl max-h-[94vh] overflow-y-auto rounded-2xl border border-[#1E293B] bg-[#0A101A] shadow-2xl shadow-black/50"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-[#1E293B] bg-[#080B12]/95 px-4 py-3 backdrop-blur-xl sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className={`h-2 w-2 shrink-0 rounded-full ${project.status === 'Terminé' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
          <span className="truncate text-[11px] font-mono uppercase tracking-[0.16em] text-[#94A3B8]">
            {project.category}
          </span>
          <span className="hidden text-[11px] font-mono text-[#475569] sm:inline">/</span>
          <span className="hidden text-[11px] font-mono text-[#8492A6] sm:inline">{project.date}</span>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            onClick={copyLink}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E293B] px-2.5 py-1.5 text-[11px] font-mono text-[#A9B6C8] transition-colors hover:border-[#168FFF]/60 hover:text-white"
            aria-label="Copier le lien de ce projet"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> : <Link2 className="h-3.5 w-3.5" aria-hidden="true" />}
            <span className="hidden sm:inline">{copied ? 'Lien copié' : 'Copier le lien'}</span>
          </button>
          {navigation && (
            <>
              <button
                onClick={() => navigation.onNavigate(navigation.previous)}
                className="rounded-lg p-2 text-[#94A3B8] transition-colors hover:bg-[#111927] hover:text-white"
                aria-label={`Projet précédent : ${navigation.previous.title}`}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="hidden font-mono text-[11px] text-[#64748B] sm:inline">
                {navigation.position}/{navigation.total}
              </span>
              <button
                onClick={() => navigation.onNavigate(navigation.next)}
                className="rounded-lg p-2 text-[#94A3B8] transition-colors hover:bg-[#111927] hover:text-white"
                aria-label={`Projet suivant : ${navigation.next.title}`}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
          <button
            onClick={onClose}
            className="rounded-lg border border-transparent p-2 text-[#94A3B8] transition-colors hover:border-[#1E293B] hover:bg-[#111927] hover:text-white"
            aria-label="Fermer le projet"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden border-b border-[#1E293B]">
        <div className="absolute inset-0 bg-circuit-grid opacity-20" />
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#168FFF]/10 blur-3xl" />

        <div className="relative grid gap-8 px-5 py-8 sm:px-8 sm:py-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:px-10 lg:py-12">
          <div>
            <div className="mb-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#1E293B] bg-[#0E1420] px-2.5 py-1 text-[11px] font-mono text-[#B8C4D6]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <h1 className="max-w-3xl text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A9B6C8] sm:text-lg">
              {project.tagline}
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[#1E293B] bg-[#0E1420]/80 p-3.5">
                <span className="block text-[10px] font-mono uppercase tracking-wider text-[#8492A6]">Année</span>
                <strong className="mt-1 block text-sm text-white">{project.date}</strong>
              </div>
              <div className="rounded-xl border border-[#1E293B] bg-[#0E1420]/80 p-3.5">
                <span className="block text-[10px] font-mono uppercase tracking-wider text-[#8492A6]">Statut</span>
                <strong className="mt-1 block text-sm text-white">{project.status}</strong>
              </div>
              <div className="col-span-2 rounded-xl border border-[#1E293B] bg-[#0E1420]/80 p-3.5 sm:col-span-1">
                <span className="block text-[10px] font-mono uppercase tracking-wider text-[#8492A6]">Profil</span>
                <strong className="mt-1 block text-sm text-white">BUT GEII · ESE</strong>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[#263447] bg-[#080B12] shadow-2xl shadow-[#168FFF]/5">
            <img
              src={project.image}
              alt={`Illustration — ${project.title}`}
              loading="lazy"
              decoding="async"
              className={`aspect-[4/3] h-full w-full ${project.imageFit === 'contain' ? `object-contain p-3 ${project.imageBackground === 'light' ? 'bg-[#F5F7F9]' : 'bg-[#080B12]'}` : 'object-cover'}`}
            />
            {project.imageFit !== 'contain' && <div className="absolute inset-0 bg-gradient-to-t from-[#080B12]/80 via-transparent to-transparent" />}
            <div className="absolute bottom-3 left-3 rounded-md border border-white/10 bg-[#080B12]/80 px-2.5 py-1.5 text-[10px] font-mono text-[#A9B6C8] backdrop-blur-md">
              {project.imageCaption ?? 'Illustration du projet'}
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
        <div className="grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
          <aside className="hidden lg:block">
            <div className="sticky top-20 space-y-2 border-l border-[#1E293B] pl-4 text-xs">
              {[
                ...(project.demoVideo ? [['demonstration', 'Démonstration']] : []),
                ['point-de-depart', 'Le point de départ'],
                ['realisation', 'Ce que j’ai fait'],
                ['fonctionnement', 'Fonctionnement'],
                ['choix-techniques', 'Choix techniques'],
                ...(study.evidence?.length || project.codeSnippet ? [['preuves', 'Éléments techniques']] : []),
                ['resultat', 'Résultat'],
                ['retour', 'Ce que j’en retiens']
              ].map(([id, label]) => (
                <a key={id} href={`#${id}`} className="block py-1.5 text-[#94A3B8] transition-colors hover:text-[#22D3EE]">
                  {label}
                </a>
              ))}
            </div>
          </aside>

          <div className="min-w-0 space-y-12">
            {project.demoVideo && (
              <section id="demonstration" className="scroll-mt-24">
                <SectionEyebrow icon={<PlayCircle className="h-3.5 w-3.5" />} label="Essai réel" />
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-white">Démonstration du robot</h2>
                <figure className="mt-5 overflow-hidden rounded-2xl border border-[#263447] bg-[#080B12]">
                  <video controls playsInline preload="none" aria-label="Vidéo de démonstration du robot suiveur de ligne" className="mx-auto block max-h-[480px] w-full object-contain">
                    <source src={project.demoVideo.src} type="video/mp4" />
                    Votre navigateur ne prend pas en charge la lecture vidéo.
                  </video>
                  <figcaption className="border-t border-[#263447] px-4 py-3 text-sm leading-6 text-[#A9B6C8]">
                    {project.demoVideo.caption}
                  </figcaption>
                </figure>
              </section>
            )}
            <section id="point-de-depart" className="scroll-mt-24">
              <SectionEyebrow icon={<CircleDot className="h-3.5 w-3.5" />} label="Contexte" />
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white">Le point de départ</h2>
              <p className="mt-4 max-w-3xl text-[15px] leading-7 text-[#A9B6C8]">{study.context}</p>

              <div className="mt-6 grid gap-3 md:grid-cols-2">
                <InfoBlock icon={<Target className="h-4 w-4" />} title="Objectif" text={study.objective} />
                <InfoBlock icon={<UserRound className="h-4 w-4" />} title="Mon rôle" text={study.role} />
              </div>
            </section>

            <section id="realisation" className="scroll-mt-24">
              <SectionEyebrow icon={<Wrench className="h-3.5 w-3.5" />} label="Réalisation" />
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white">Ce que j’ai réellement fait</h2>
              <p className="mt-2 text-sm leading-6 text-[#7E8CA0]">
                Les éléments ci-dessous correspondent aux parties effectivement travaillées dans le projet.
              </p>

              <div className="mt-6 divide-y divide-[#1E293B] overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0E1420]">
                {study.contributions.map((item, index) => (
                  <div key={item.title} className="grid gap-3 p-5 sm:grid-cols-[42px_1fr] sm:p-6">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#168FFF]/30 bg-[#168FFF]/[0.08] text-xs font-mono font-bold text-[#22D3EE]">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-[#8F9DB0]">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {study.flow && study.flow.length > 0 && (
              <section id="fonctionnement" className="scroll-mt-24">
                <SectionEyebrow icon={<Cpu className="h-3.5 w-3.5" />} label="Architecture" />
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-white">Comment ça fonctionne</h2>
                <p className="mt-2 text-sm leading-6 text-[#7E8CA0]">
                  Vue simplifiée du chemin principal, sans ajouter de blocs qui ne font pas partie du projet.
                </p>

                <div className="mt-6 overflow-x-auto rounded-2xl border border-[#1E293B] bg-[#080B12] p-5 sm:p-6">
                  <div className="flex min-w-max items-stretch gap-2">
                    {study.flow.map((step, index) => (
                      <div key={`${step.label}-${index}`} className="flex items-center gap-2">
                        <div className="w-36 rounded-xl border border-[#263447] bg-[#111927] p-3.5 sm:w-40">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-[#168FFF]">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <h3 className="mt-2 text-sm font-semibold text-white">{step.label}</h3>
                          <p className="mt-1 text-[11px] leading-5 text-[#8492A6]">{step.detail}</p>
                        </div>
                        {index < study.flow!.length - 1 && <ChevronRight className="h-4 w-4 shrink-0 text-[#36506F]" />}
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {study.technicalChoices && study.technicalChoices.length > 0 && (
              <section id="choix-techniques" className="scroll-mt-24">
                <SectionEyebrow icon={<Cpu className="h-3.5 w-3.5" />} label="Technique" />
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-white">Choix techniques</h2>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {study.technicalChoices.map((choice) => (
                    <div key={choice.label} className="rounded-xl border border-[#1E293B] bg-[#0E1420] p-5">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#8492A6]">{choice.label}</span>
                      <div className="mt-1.5 text-sm font-semibold text-white">{choice.value}</div>
                      {choice.detail && <p className="mt-1 text-xs leading-5 text-[#8492A6]">{choice.detail}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {(study.evidence?.length || project.codeSnippet) && (
              <section id="preuves" className="scroll-mt-24">
                <SectionEyebrow icon={<Cpu className="h-3.5 w-3.5" />} label="Éléments techniques" />
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-white">Schémas, mesures et code</h2>
                {study.evidence && (
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {study.evidence.map((item, index) => (
                      <figure key={item.image} className={`overflow-hidden rounded-xl border border-[#263447] bg-[#0E1420] ${index === 0 || item.wide ? 'sm:col-span-2' : ''}`}>
                        <a href={item.image} target="_blank" rel="noreferrer" aria-label={`Agrandir : ${item.caption}`}>
                          <img src={item.image} alt={item.alt} loading="lazy" decoding="async" className="mx-auto block h-auto w-auto max-w-full bg-white object-contain p-2" />
                        </a>
                        <figcaption className="p-3 text-xs leading-5 text-[#A9B6C8]">{item.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}
                {project.codeSnippet && (
                  <div className="mt-5 overflow-hidden rounded-xl border border-[#263447] bg-[#080B12]">
                    <div className="border-b border-[#263447] px-4 py-3 text-xs font-mono text-[#22D3EE]">{project.id === 'sae3-robot-suiveur-ligne' ? 'Extrait du correcteur PI' : project.codeSnippet.filename} · {project.codeSnippet.language}</div>
                    <pre className="overflow-x-auto p-4 text-xs leading-6 text-[#D1D9E6]"><code>{project.codeSnippet.code}</code></pre>
                  </div>
                )}
              </section>
            )}

            <section id="resultat" className="scroll-mt-24">
              <SectionEyebrow icon={<CheckCircle2 className="h-3.5 w-3.5" />} label="Validation" />
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white">Résultat obtenu</h2>
              <div className="mt-5 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.035] p-5 sm:p-6">
                <p className="text-[15px] leading-7 text-[#B8C4D6]">{study.result}</p>
              </div>
            </section>

            <section id="retour" className="scroll-mt-24">
              <SectionEyebrow icon={<Lightbulb className="h-3.5 w-3.5" />} label="Retour d’expérience" />
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white">Ce que j’en retiens</h2>
              <div className="mt-5 space-y-3">
                {study.learnings.map((learning) => (
                  <div key={learning} className="flex items-start gap-3 text-sm leading-6 text-[#A9B6C8]">
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#22D3EE]" />
                    <span>{learning}</span>
                  </div>
                ))}
              </div>

              {study.note && (
                <p className="mt-7 border-l-2 border-[#334155] pl-4 text-xs leading-5 text-[#8492A6]">
                  {study.note}
                </p>
              )}
            </section>
          </div>
        </div>
      </div>

      {navigation && (
        <nav aria-label="Autres projets" className="grid grid-cols-2 gap-3 border-t border-[#1E293B] bg-[#080B12] px-5 py-4 sm:px-8 lg:px-10">
          <button
            onClick={() => navigation.onNavigate(navigation.previous)}
            className="group rounded-xl border border-[#1E293B] bg-[#0E1420] p-3 text-left transition-colors hover:border-[#168FFF]/60"
          >
            <span className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#8492A6]">
              <ChevronLeft className="h-3 w-3" aria-hidden="true" /> Projet précédent
            </span>
            <span className="mt-1 block text-sm font-semibold text-white group-hover:text-[#22D3EE] line-clamp-2">{navigation.previous.title}</span>
          </button>
          <button
            onClick={() => navigation.onNavigate(navigation.next)}
            className="group rounded-xl border border-[#1E293B] bg-[#0E1420] p-3 text-right transition-colors hover:border-[#168FFF]/60"
          >
            <span className="flex items-center justify-end gap-1 text-[10px] font-mono uppercase tracking-wider text-[#8492A6]">
              Projet suivant <ChevronRight className="h-3 w-3" aria-hidden="true" />
            </span>
            <span className="mt-1 block text-sm font-semibold text-white group-hover:text-[#22D3EE] line-clamp-2">{navigation.next.title}</span>
          </button>
        </nav>
      )}

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1E293B] bg-[#080B12] px-5 py-4 sm:px-8 lg:px-10">
        <div className="text-[11px] font-mono text-[#8492A6]">
          {project.status} · {project.date}
        </div>
        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#1E293B] bg-[#111927] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#168FFF]/60"
            >
              <Github className="h-4 w-4" />
              Code source
              <ExternalLink className="h-3.5 w-3.5 text-[#8492A6]" />
            </a>
          )}
          <button
            onClick={onClose}
            className="rounded-lg px-3.5 py-2 text-xs font-semibold text-[#94A3B8] transition-colors hover:bg-[#111927] hover:text-white"
          >
            Fermer
          </button>
        </div>
      </footer>
    </article>
  );
}

function SectionEyebrow({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-[#22D3EE]">
      {icon}
      <span>{label}</span>
    </div>
  );
}

function InfoBlock({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-xl border border-[#1E293B] bg-[#0E1420] p-5">
      <div className="flex items-center gap-2 text-xs font-semibold text-white">
        <span className="text-[#168FFF]">{icon}</span>
        {title}
      </div>
      <p className="mt-2.5 text-sm leading-6 text-[#8F9DB0]">{text}</p>
    </div>
  );
}
