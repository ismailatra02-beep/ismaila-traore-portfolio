import { useRef } from 'react';
import { Project } from '../types';
import { TechnicalProjectDetail } from './TechnicalProjectDetail';
import { useAccessibleModal } from '../hooks/useAccessibleModal';

interface ProjectModalProps {
  project: Project | null;
  projects: Project[];
  onClose: () => void;
  onNavigate: (project: Project) => void;
}

export function ProjectModal({ project, projects, onClose, onNavigate }: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  useAccessibleModal(Boolean(project), onClose, modalRef);

  if (!project) return null;

  const index = projects.findIndex((item) => item.id === project.id);
  const navigation =
    projects.length > 1 && index >= 0
      ? {
          previous: projects[(index - 1 + projects.length) % projects.length],
          next: projects[(index + 1) % projects.length],
          onNavigate,
          position: index + 1,
          total: projects.length,
        }
      : undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/85 p-2 backdrop-blur-md sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Présentation du projet ${project.title}`}
        tabIndex={-1}
        className="w-full max-w-6xl outline-none"
      >
        <TechnicalProjectDetail key={project.id} project={project} onClose={onClose} navigation={navigation} />
      </div>
    </div>
  );
}
