import { motion } from 'motion/react';
import { Cpu, FlaskConical, Target, CheckCircle2 } from 'lucide-react';

export function About() {
  const highlights = [
    {
      icon: Cpu,
      title: 'Systèmes embarqués',
      desc: 'Travail sur microcontrôleurs, firmware en C et interaction entre le logiciel et les périphériques matériels.',
    },
    {
      icon: FlaskConical,
      title: 'Mesure & validation',
      desc: 'Travaux pratiques d’électronique, capteurs, instrumentation et vérification du comportement des circuits et systèmes.',
    },
    {
      icon: Target,
      title: 'Objectif professionnel',
      desc: 'Développer mon expérience en entreprise puis poursuivre vers un cursus d’ingénieur en électronique et systèmes embarqués.',
    },
  ];

  return (
    <section id="about" className="relative bg-[#080B12] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#168FFF]" />
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#22D3EE]">
                PROFIL & OBJECTIFS
              </span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">À PROPOS DE MOI</h2>
          </div>
          <div className="text-xs font-mono text-[#A9B6C8]">BUT GEII • PARCOURS ESE</div>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="relative space-y-6 overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0E1420] p-8 lg:col-span-7"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-[#168FFF]/15 blur-2xl" />

            <div className="space-y-4 text-base leading-relaxed sm:text-lg">
              <p className="font-medium text-white">
                Je suis <strong className="font-semibold text-[#22D3EE]">Ismaila TRAORE</strong>, étudiant en 2e année de BUT Génie Électrique et Informatique Industrielle, parcours Électronique et Systèmes Embarqués (ESE).
              </p>
              <p className="text-sm leading-7 text-[#A9B6C8] sm:text-base">
                Je m’intéresse particulièrement à la programmation sur microcontrôleurs, à l’électronique numérique et aux systèmes où le logiciel interagit directement avec le matériel.
              </p>
              <p className="text-sm leading-7 text-[#A9B6C8] sm:text-base">
                À travers mes projets, je cherche à progresser aussi bien sur la conception que sur la mise au point et la compréhension du fonctionnement réel des systèmes. Mon objectif est d’acquérir davantage d’expérience en entreprise, puis de poursuivre vers une formation d’ingénieur spécialisée en électronique et systèmes embarqués.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-[#1E293B] pt-6">
              {['2e année de BUT GEII', 'parcours ESE', 'Alternance BUT 3 : sept. 2027 • 12 mois'].map((label, index) => (
                <div
                  key={label}
                  className="flex items-center gap-2 rounded-lg border border-[#1E293B] bg-[#111927] px-3 py-1.5 text-xs font-mono text-[#F8FAFC]"
                >
                  <CheckCircle2 className={`h-3.5 w-3.5 ${index === 1 ? 'text-[#22D3EE]' : 'text-[#168FFF]'}`} aria-hidden="true" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4 lg:col-span-5"
          >
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-2xl border border-[#1E293B] bg-[#0E1420] p-5 transition-colors hover:border-[#168FFF]/50">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1E293B] bg-[#111927] text-[#168FFF]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-[#A9B6C8]">{item.desc}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
