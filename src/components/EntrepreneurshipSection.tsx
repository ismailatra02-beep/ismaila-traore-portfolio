import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Globe2, ShieldCheck, Zap, Users2 } from 'lucide-react';
import { beggJobData } from '../data/beggjob';
import { BeggJobModal } from './BeggJobModal';

export function EntrepreneurshipSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="entrepreneurship" className="py-20 relative bg-[#080B12] overflow-hidden">
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/2 -right-32 w-80 h-80 bg-[#168FFF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-60 h-60 bg-[#22D3EE]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#168FFF]" />
              <span className="text-xs font-mono tracking-widest text-[#22D3EE] uppercase font-semibold">
                PROJET ENTREPRENEURIAL
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              INNOVATION & ENTREPRENEURIAT
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8] mt-1.5 max-w-2xl">
              Au-delà des projets techniques, BËGG JOB montre ma démarche de conception d’un produit numérique à partir d’un besoin terrain.
            </p>
          </div>

          <div className="text-xs font-mono text-[#94A3B8] tracking-wider uppercase">
            <span className="text-[#168FFF]">DIMENSION PRODUIT.</span> PROJET COMPLÉMENTAIRE
          </div>
        </div>

        {/* Clean & Streamlined Card (No cluttered mockups) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="group relative rounded-2xl bg-[#0E1420] border border-[#1E293B] hover:border-[#168FFF]/50 transition-all duration-300 hover:shadow-2xl hover:shadow-[#168FFF]/10 overflow-hidden p-6 sm:p-8 lg:p-10 space-y-8"
        >
          {/* Top subtle highlight line */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#168FFF]/30 to-transparent" />

          {/* Header Row: Badges, Title & Scope */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-md bg-[#168FFF]/15 border border-[#168FFF]/30 text-xs font-mono font-bold text-[#22D3EE]">
                {beggJobData.name}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-[#111927] border border-[#1E293B] text-[11px] font-mono text-[#94A3B8]">
                {beggJobData.category}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#94A3B8]">
                <Globe2 className="w-3 h-3 text-[#168FFF]" aria-hidden="true" />
                <span>{beggJobData.badge}</span>
              </span>
            </div>

            <div className="max-w-4xl space-y-3">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight group-hover:text-[#22D3EE] transition-colors leading-snug">
                Plateforme de mise à disposition de personnel temporaire
              </h3>

              <p className="text-sm sm:text-base text-[#D1D9E6] leading-relaxed">
                {beggJobData.shortDescription} {beggJobData.complementaryDescription}
              </p>
            </div>
          </div>

          {/* Slogan Banner */}
          <div className="p-4 rounded-xl bg-[#111927] border-l-4 border-l-[#168FFF] border border-[#1E293B] text-xs sm:text-sm font-mono text-[#22D3EE] italic max-w-3xl shadow-inner">
            {beggJobData.slogan}
          </div>

          {/* 3 Core Value Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-[#111927]/80 border border-[#1E293B] space-y-1.5 hover:border-[#168FFF]/40 transition-colors">
              <div className="flex items-center gap-2 text-white text-xs font-mono font-bold">
                <Zap className="w-4 h-4 text-[#168FFF]" aria-hidden="true" />
                <span>MISE EN RELATION RÉACTIVE</span>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Mise en relation pensée pour rapprocher les besoins ponctuels des entreprises et les travailleurs disponibles.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#111927]/80 border border-[#1E293B] space-y-1.5 hover:border-[#168FFF]/40 transition-colors">
              <div className="flex items-center gap-2 text-white text-xs font-mono font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>TRANSPARENCE (JUB)</span>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Une expérience conçue pour rendre plus lisibles les missions, les heures, les contrats et les rémunérations.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#111927]/80 border border-[#1E293B] space-y-1.5 hover:border-[#168FFF]/40 transition-colors">
              <div className="flex items-center gap-2 text-white text-xs font-mono font-bold">
                <Users2 className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
                <span>IMPACT LOCAL</span>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Construire d’abord une solution adaptée au contexte sénégalais, avec une ambition d’évolution progressive.
              </p>
            </div>
          </div>

          {/* Bottom Bar: Role, Tags & Action Button */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pt-4 border-t border-[#1E293B]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-[#94A3B8]">
                <span className="text-white font-semibold">Mon implication :</span>
                <span className="text-[#D1D9E6]">Conception produit, parcours utilisateurs, modèle B2B et architecture fonctionnelle</span>
              </div>
              
              <div className="flex flex-wrap gap-1.5">
                {beggJobData.tags.slice(0, 6).map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded bg-[#111927] border border-[#1E293B] text-xs font-mono text-[#94A3B8]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="shrink-0 w-full lg:w-auto">
              <button
                onClick={() => setIsModalOpen(true)}
                id="btn-discover-beggjob"
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-mono font-semibold text-white bg-[#168FFF] hover:bg-[#168FFF]/90 border border-transparent rounded-lg transition-all duration-200 shadow-md shadow-[#168FFF]/20 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Découvrir BËGG JOB</span>
                <ArrowUpRight className="w-4 h-4 text-white" />
              </button>
            </div>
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
