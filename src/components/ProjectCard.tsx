import { Github, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  featured?: boolean;
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

export function ProjectCard({ project, onSelect, featured = false }: ProjectCardProps) {
  const showVideo = featured && project.demoVideo && !prefersReducedMotion();
  return (
    <article
      id={`project-card-${project.id}`}
      className={`group flex h-full flex-col ${featured ? 'lg:flex-row' : ''} rounded-2xl bg-[#111927] border border-[#1E293B] hover:border-[#168FFF]/60 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#168FFF]/10 overflow-hidden`}
    >
      {/* Visual Thumbnail */}
      <div className={`relative aspect-[16/10] overflow-hidden bg-[#0E1420] border-b border-[#1E293B] ${featured ? 'lg:aspect-auto lg:h-[440px] lg:w-[52%] lg:shrink-0 lg:border-b-0 lg:border-r' : ''}`}>
        {showVideo ? (
          <>
          <img
            src={project.image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
          />
          <video
            src={project.demoVideo!.src}
            poster={project.image}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={project.demoVideo!.caption}
            className="absolute inset-0 w-full h-full object-contain object-center"
          />
          </>
        ) : (
        <img
          src={project.image}
          alt={project.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-center group-hover:scale-105 transition-transform duration-500 ease-out ${project.imageFit === 'contain' ? `object-contain p-3 ${project.imageBackground === 'light' ? 'bg-[#F5F7F9]' : 'bg-[#080B12]'}` : 'object-cover'}`}
        />
        )}

        {/* Subtle dark gradient overlay */}
        {project.imageFit !== 'contain' && <div className="absolute inset-0 bg-gradient-to-t from-[#111927] via-transparent to-black/30" />}
        <div className="project-scanline absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#22D3EE]/80 to-transparent opacity-0 group-hover:opacity-100" aria-hidden="true" />

        {featured && (
          <span className="absolute bottom-3 right-3 rounded-md border border-[#168FFF]/40 bg-[#080B12]/90 px-2.5 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider text-[#22D3EE]">
            Projet phare
          </span>
        )}

        {project.imageCaption && !showVideo && (
          <span className="absolute bottom-3 left-3 right-auto max-w-[calc(100%-1.5rem)] rounded-md border border-[#1E293B] bg-[#080B12]/90 px-2.5 py-1 text-[10px] font-mono leading-4 text-[#D1D9E6]">
            {project.imageCaption}
          </span>
        )}

        {/* Category badge */}
        <div className="absolute top-3.5 left-3.5 max-w-[calc(100%-7rem)]">
          <span className="inline-block px-2.5 py-1 rounded-md bg-[#080B12]/85 backdrop-blur-md border border-[#1E293B] text-[11px] font-mono font-medium text-[#22D3EE]">
            {project.category}
          </span>
        </div>

        {/* Status indicator */}
        <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#080B12]/85 backdrop-blur-md border border-[#1E293B] text-[11px] font-mono text-[#94A3B8]">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              project.status === 'Terminé' ? 'bg-emerald-400' : 'bg-amber-400'
            }`}
          />
          <span>{project.status}</span>
        </div>
      </div>

      {/* Card Content */}
      <div className={`p-6 flex flex-col flex-1 justify-between space-y-4 ${featured ? 'lg:p-8' : ''}`}>
        <div className="space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className={`${featured ? 'text-2xl' : 'text-xl'} font-bold text-white group-hover:text-[#22D3EE] transition-colors leading-snug`}>
              {project.title}
            </h3>
            <span className="shrink-0 text-xs font-mono text-[#94A3B8]/85 pt-1">
              {project.date}
            </span>
          </div>

          <p className={`text-sm text-[#94A3B8] leading-relaxed ${featured ? '' : 'line-clamp-3'}`}>
            {project.description}
          </p>
          {featured && project.features.length > 0 && (
            <ul className="space-y-1.5 pt-1">
              {project.features.slice(0, 3).map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-[#CBD5E1]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-4 pt-2">
          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, featured ? 8 : 5).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 text-xs font-mono text-[#F8FAFC]/90 bg-[#0E1420] border border-[#1E293B] rounded"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > (featured ? 8 : 5) && (
              <span className="px-2 py-0.5 text-xs font-mono text-[#94A3B8] bg-[#0E1420] border border-[#1E293B] rounded">
                +{project.technologies.length - (featured ? 8 : 5)}
              </span>
            )}
          </div>

          {/* Action Footer */}
          <div className="pt-3 border-t border-[#1E293B]/70 flex items-center justify-between">
            <button
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1.5 rounded-md py-2 text-xs font-semibold text-[#168FFF] hover:text-[#22D3EE] transition-colors"
              id={`view-details-${project.id}`}
              aria-label={`Voir le projet : ${project.title}`}
            >
              <span>Voir le projet</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center text-[#94A3B8] hover:text-white hover:bg-[#0E1420] rounded-md transition-colors"
                title="Dépôt GitHub"
                aria-label={`Code source GitHub de ${project.title}`}
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
