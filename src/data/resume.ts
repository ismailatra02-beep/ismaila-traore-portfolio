import { professionalExperiences } from './experiences';

export type ResumeVersionId = 'but3' | 'ingenieur';

export interface ResumeVersion {
  id: ResumeVersionId;
  label: string;
  summary: string;
  headline: string;
  rhythm: string;
  profile: string;
  pdfUrl: string;
  fileName: string;
}

const profileEnd =
  'Mes projets en électronique et programmation embarquée, associés à mes expériences en électrotechnique, me permettent d’aborder la conception, l’intégration et la validation de systèmes électriques et électroniques.';

export const resumeVersions: Record<ResumeVersionId, ResumeVersion> = {
  but3: {
    id: 'but3',
    label: 'CV BUT3',
    summary: 'BUT3 GEII en alternance • septembre 2027 • 12 mois',
    headline: 'Alternance en BUT3 GEII — septembre 2027',
    rhythm: 'Alternance 12 mois • 2 sem. entreprise / 2 sem. IUT',
    profile: `Étudiant en BUT GEII, parcours Électronique et Systèmes Embarqués (ESE), je recherche une alternance de 12 mois en BUT3 à partir de septembre 2027. ${profileEnd}`,
    pdfUrl: '/cv/CV_TRAORE_ALTERNANCE_BUT3_2027.pdf',
    fileName: 'CV_TRAORE_ALTERNANCE_BUT3_2027.pdf',
  },
  ingenieur: {
    id: 'ingenieur',
    label: 'CV cycle ingénieur',
    summary: 'Cycle ingénieur en apprentissage • septembre 2027 • 36 mois',
    headline: 'Alternance en cycle ingénieur — septembre 2027',
    rhythm: 'Apprentissage 36 mois • rythme selon l’école',
    profile: `Étudiant en BUT GEII, parcours Électronique et Systèmes Embarqués (ESE), je souhaite intégrer un cycle ingénieur en apprentissage dès septembre 2027. ${profileEnd}`,
    pdfUrl: '/cv/CV_TRAORE_ALTERNANCE_INGENIEUR_2027.pdf',
    fileName: 'CV_TRAORE_ALTERNANCE_INGENIEUR_2027.pdf',
  },
};

export const resumeVersionOrder: ResumeVersionId[] = ['but3', 'ingenieur'];

export const resumeData = {
  domains: ['Électronique', 'Électrotechnique', 'Systèmes embarqués'],
  mobility: 'France entière',
  permit: 'Permis B',
  phone: '06 41 09 56 56',
  location: 'Paris 18e',
  portfolio: 'https://ismaila-traore.vercel.app/',
  skills: [
    {
      label: 'Électronique et systèmes embarqués',
      value: 'STM32, AVR, C/C++, capteurs, ADC, I²C, UART, interruptions, timers, PWM, conception et essais de cartes électroniques.',
    },
    {
      label: 'Logique numérique',
      value: 'VHDL, FPGA, simulation ModelSim, synthèse et implantation Quartus II.',
    },
    {
      label: 'Électrotechnique / IRVE',
      value: 'Lecture de schémas, dimensionnement de canalisations, choix de protections, câblage, raccordement, contrôles, essais et diagnostic.',
    },
    {
      label: 'Automatisme et commande',
      value: 'Ladder, PL7 Pro, Python, asservissement PI, moteurs à courant continu.',
    },
    {
      label: 'CAO et simulation',
      value: 'AutoCAD, KiCad, Proteus, EasyEDA, PSIM, Schemaplic, WinRelais, WinSchem, MATLAB.',
    },
    {
      label: 'Outils',
      value: 'VS Code, Git.',
    },
    {
      label: 'Référentiels rencontrés',
      value: 'NF C 14-100, NF C 15-100-7-722, NF C 18-510.',
    },
  ],
  experiences: professionalExperiences.map((experience) => ({
    company: experience.company,
    role: experience.upcoming ? `${experience.role} (prévu)` : experience.role,
    date: experience.date,
    bullets: experience.bullets,
  })),
  projects: [
    {
      title: 'RSLang — programmer un microcontrôleur en français',
      detail:
        'Langage en français et IDE Python/Tkinter pour programmer des cartes Arduino, STM32 et ESP32 par liaison série.',
    },
    {
      title: 'Robot autonome suiveur de ligne',
      detail:
        'Carte de capteurs CNY70, conversion ADS1115, commande PWM des moteurs et mesure de vitesse par encodeurs ; travaux sur l’asservissement PI.',
    },
    {
      title: 'Conception logique sur FPGA',
      detail: 'VHDL sur DE0 et DE10-Nano : additionneurs, logique séquentielle, afficheurs via 74HC595, acquisition ADC 12 bits.',
    },
    {
      title: 'Système de tir laser — SAE BUT1',
      detail:
        'Conception de la carte pistolet (déclenchement, temporisation, protection de polarité) et de la carte affichage (score).',
    },
  ],
  education: [
    {
      period: '2026 – 2027',
      institution: 'IUT d’Évry Val d’Essonne — Université Paris-Saclay',
      detail: 'BUT GEII — parcours ESE : BUT2 (2e année). Parcours à Évry : 2026–2028 si poursuite en BUT3.',
    },
    {
      period: '2025 – 2026',
      institution: 'IUT du Havre',
      detail: 'BUT 1 génie électrique et informatique industrielle',
    },
    {
      period: '2023 – 2024',
      institution: 'Lycée polyvalent La Briquerie — Thionville',
      detail: 'BTS électrotechnique',
    },
    {
      period: '2023',
      institution: 'Lycée Seydina Limamou Laye — Sénégal',
      detail: 'Baccalauréat T2 — Électrotechnique et Électronique',
    },
  ],
  languages: [
    'Français : courant',
    'Anglais : B2',
    'Wolof : langue maternelle',
  ],
  interests: ['Veille technologique en systèmes embarqués', 'Projet entrepreneurial BËGG JOB', 'Football — pratique en club'],
} as const;
