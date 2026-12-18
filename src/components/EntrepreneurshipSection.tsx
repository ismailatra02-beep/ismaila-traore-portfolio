import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Globe2 } from 'lucide-react';
import { beggJobData } from '../data/beggjob';
import { BeggJobModal } from './BeggJobModal';

export function EntrepreneurshipSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="entrepreneurship" className="py-14 relative bg-[#080B12] overflow-hidden border-t border-[#1E293B]/70">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#168FFF]" />
            <span className="text-xs font-mono tracking-widest text-[#22D3EE] uppercase font-semibold">
              PROJET PERSONNEL
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            À CÔTÉ DES ÉTUDES
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="relative rounded-2xl bg-[#0E1420] border border-[#1E293B] hover:border-[#168FFF]/50 transition-colors duration-300 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center gap-6"
        >
          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-md bg-[#168FFF]/15 border border-[#168FFF]/30 text-xs font-mono font-bold text-[#22D3EE]">
                {beggJobData.name}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#94A3B8]">
                <Globe2 className="w-3 h-3 text-[#168FFF]" aria-hidden="true" />
                <span>{beggJobData.badge}</span>
              </span>
            </div>
            <p className="text-sm text-[#D1D9E6] leading-relaxed max-w-3xl">
              Projet personnel mené à côté de mes études : une plateforme sénégalaise de mise à disposition de personnel
              temporaire, pour aider les entreprises à répondre à leurs besoins ponctuels.
            </p>
            <p className="text-sm text-[#94A3B8] leading-relaxed max-w-3xl">
              <span className="font-semibold text-white">Ce que ce projet m’apporte : </span>
              mener un projet de bout en bout, de l’analyse d’un besoin terrain à la conception du produit
              (parcours utilisateurs, architecture fonctionnelle, modèle B2B).
            </p>
          </div>

          <div className="shrink-0">
            <button
              onClick={() => setIsModalOpen(true)}
              id="btn-discover-beggjob"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-mono font-semibold text-[#22D3EE] bg-[#080B12] hover:bg-[#111927] border border-[#168FFF]/40 hover:border-[#168FFF] rounded-lg transition-colors"
            >
              <span>En savoir plus</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <BeggJobModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
