import { useState } from 'react';
import { motion } from 'motion/react';

import { projectsData } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { Project } from '../types';

export function SelectedProjects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 relative bg-[#080B12]">
      {/* Subtle top edge glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#168FFF]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#168FFF]" />
              <span className="text-xs font-mono tracking-widest text-[#22D3EE] uppercase font-semibold">
                TRAVAUX & RÉALISATIONS
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              PROJETS SÉLECTIONNÉS
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#94A3B8] tracking-wider uppercase">
            <span className="text-[#168FFF]">PROJETS RÉELS.</span> DÉMARCHE EXPLIQUÉE.
          </div>
        </div>

        {/* Responsive project cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projectsData.map((project, idx) => (
            <motion.div
              key={project.id}
              className="h-full"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <ProjectCard
                project={project}
                onSelect={(proj) => setSelectedProject(proj)}
              />
            </motion.div>
          ))}
        </div>

      </div>

      {/* Interactive Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
