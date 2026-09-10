import { useRef } from 'react';
import { Project } from '../types';
import { TechnicalProjectDetail } from './TechnicalProjectDetail';
import { useAccessibleModal } from '../hooks/useAccessibleModal';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  useAccessibleModal(Boolean(project), onClose, modalRef);

  if (!project) return null;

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
        <TechnicalProjectDetail project={project} onClose={onClose} />
      </div>
    </div>
  );
}
