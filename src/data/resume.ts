import { professionalExperiences } from './experiences';

export const RESUME_PDF_URL = '/cv/CV_TRAORE_ALTERNANCE_INGENIEUR_2027.pdf';
export const RESUME_FILE_NAME = 'CV_TRAORE_ALTERNANCE_INGENIEUR_2027.pdf';

export const resumeData = {
  headline: 'Alternance en cycle ingénieur — septembre 2027',
  domains: ['Électronique', 'Électrotechnique', 'Systèmes embarqués'],
  rhythm: 'Apprentissage 36 mois (selon cursus)',
  mobility: 'France entière',
  permit: 'Permis B',
  phone: '06 41 09 56 56',
  location: 'Paris 18e',
  portfolio: 'https://ismaila-traore.vercel.app/',
  profile:
    'Étudiant en BUT GEII, parcours Électronique et Systèmes Embarqués (ESE), je souhaite intégrer un cycle ingénieur en apprentissage dès septembre 2027. Mes projets en électronique et programmation embarquée, associés à mes expériences en électrotechnique, me permettent d’aborder la conception, l’intégration et la validation de systèmes électriques et électroniques.',
  skills: [
    {
      label: 'Électronique et systèmes embarqués',
      value: 'STM32, AVR, C/C++, capteurs, ADC, I²C, SPI, UART, interruptions, timers, PWM, conception et essais de cartes électroniques.',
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
      title: 'Système d’acquisition multicapteur sur STM32',
      detail:
        'Développement d’un firmware en C sur STM32 : acquisition de données issues de capteurs, communications I²C/SPI/UART, interruptions, timers, filtrage et sérialisation des trames.',
    },
    {
      title: 'Robot autonome suiveur de ligne',
      detail:
        'Carte de capteurs CNY70, conversion ADS1115, commande PWM des moteurs et mesure de vitesse par encodeurs ; travaux sur l’asservissement PI.',
    },
    {
      title: 'Conception logique sur FPGA',
      detail: 'Additionneur paramétrable en VHDL, simulation sous ModelSim et validation sur carte DE0 avec Quartus II.',
    },
    {
      title: 'Système de tir laser électronique',
      detail:
        'Réalisation autour de trois cartes électroniques : pilotage du module infrarouge, gestion du déclenchement, alimentation et validation par essais fonctionnels.',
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
