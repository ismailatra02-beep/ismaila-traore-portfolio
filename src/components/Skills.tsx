import { Cpu, CircuitBoard, Code2, Binary, Network, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { skillsData } from '../data/skills';

export function Skills() {
  const iconMap: Record<string, typeof Cpu> = {
    Cpu,
    CircuitBoard,
    Code2,
    Binary,
    Network,
    Wrench,
  };

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-y border-[#1E293B]/70 bg-[#0E1420]/70 py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-circuit-dots opacity-40" />
      <div className="pointer-events-none absolute -top-32 right-10 h-72 w-72 rounded-full bg-[#168FFF]/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 left-10 h-72 w-72 rounded-full bg-[#22D3EE]/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#22D3EE]" />
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#168FFF]">
                DOMAINES & SAVOIR-FAIRE
              </span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              COMPÉTENCES TECHNIQUES
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#A9B6C8]">
              Compétences mobilisées dans mes projets et travaux pratiques. Je privilégie ici les outils et notions que je peux expliquer et défendre concrètement.
            </p>
          </div>

          <div className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
            <span className="text-[#168FFF]">PRATIQUE.</span> PROJETS. TP.
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillsData.map((category, index) => {
            const Icon = iconMap[category.iconName] || Cpu;
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group flex h-full flex-col justify-between rounded-2xl border border-[#1E293B] bg-[#111927] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#168FFF]/60 hover:shadow-xl hover:shadow-[#168FFF]/5 sm:p-7"
              >
                <div>
                  <div className="mb-4 flex items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#1E293B] bg-[#080B12] text-[#168FFF] transition-colors group-hover:border-[#168FFF]/60 group-hover:text-[#22D3EE]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold tracking-tight text-white transition-colors group-hover:text-[#22D3EE]">
                        {category.title}
                      </h3>
                      <p className="text-xs font-mono text-[#A9B6C8]">{category.subtitle}</p>
                    </div>
                  </div>

                  <p className="mb-6 text-sm leading-6 text-[#A9B6C8]">{category.description}</p>
                </div>

                <div className="border-t border-[#1E293B]/70 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#1E293B] bg-[#080B12] px-2.5 py-1 text-[11px] font-mono text-[#E2E8F0] transition-colors group-hover:border-[#168FFF]/30"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
