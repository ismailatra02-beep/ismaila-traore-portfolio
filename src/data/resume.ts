export const RESUME_PDF_URL = '/cv/CV_TRAORE_BUT3_GEII_ESE.pdf';
export const RESUME_FILE_NAME = 'CV_TRAORE_BUT3_GEII_ESE.pdf';

export const resumeData = {
  headline: 'Alternance BUT 3 GEII ESE — septembre 2027 — 12 mois',
  domains: ['Électronique', 'Systèmes embarqués', 'Électrotechnique', 'Informatique industrielle'],
  rhythm: '2 semaines en entreprise / 2 semaines à l’IUT',
  mobility: 'Île-de-France',
  permit: 'Permis B',
  phone: '06 41 09 56 56',
  location: 'Paris 18e',
  portfolio: 'https://ismaila-traore.vercel.app/',
  profile:
    'Étudiant en BUT GEII, parcours Électronique et Systèmes Embarqués (ESE), je recherche une alternance de 12 mois pour effectuer ma 3e année à partir de septembre 2027. Mes expériences et projets m’ont permis de travailler sur la programmation embarquée, l’électronique, AutoCAD, le dimensionnement électrique et les installations IRVE, aussi bien en phase d’étude que sur chantier.',
  skills: [
    {
      label: 'Électronique et systèmes embarqués',
      value: 'STM32, C/C++, microcontrôleurs, I²C, SPI, UART, PWM, capteurs, interruptions, timers, conception de circuits.',
    },
    {
      label: 'Électrotechnique / IRVE',
      value: 'Lecture de schémas, dimensionnement de canalisations, choix de protections, câblage, raccordement, contrôles, essais et diagnostic.',
    },
    {
      label: 'Automatisme / informatique industrielle',
      value: 'Python, Ladder, PL7 Pro.',
    },
    {
      label: 'CAO et simulation',
      value: 'AutoCAD, KiCad, Proteus, EasyEDA, PSIM, WinRelais, WinSchem.',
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
  experiences: [
    {
      company: 'FCLEC — Gentilly',
      role: 'Technicien électricien stagiaire',
      date: 'Juin – août 2026',
      bullets: [
        'Étude d’une infrastructure IRVE collective de 88 places à Suresnes et travaux liés aux colonnes montantes.',
        'Exploitation de plans AutoCAD, participation au dimensionnement des canalisations et au choix des protections et des matériels.',
        'Réalisation de dérivations vers des points de charge ; participation à la pose de gaines, de chemins de câbles, de distributeurs, de disjoncteurs et de compteurs Linky.',
      ],
    },
    {
      company: 'Citeos (VINCI Energies)',
      role: 'Stagiaire technicien électrotechnicien',
      date: 'Mai – juin 2024 | 8 semaines',
      bullets: [
        'Participation aux interventions de maintenance et de déploiement sur les réseaux électriques et les systèmes d’éclairage public.',
        'Lecture de schémas, aide au raccordement d’armoires électriques et au diagnostic de pannes sur le terrain.',
      ],
    },
  ],
  projects: [
    {
      title: 'Système d’acquisition multicapteur sur STM32',
      detail:
        'Développement d’un firmware en C sur STM32 : acquisition de données issues de capteurs, communications I²C/SPI/UART, interruptions, timers, filtrage et sérialisation des trames.',
    },
    {
      title: 'Robot autonome suiveur de ligne',
      detail:
        'Programmation des capteurs, commande des moteurs par PWM, mesure de vitesse et asservissement de la trajectoire.',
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
    'Anglais : intermédiaire (B1 — lecture de documentation technique)',
    'Wolof : langue maternelle',
  ],
  interests: ['Football — pratique en club', 'Veille technologique en systèmes embarqués', 'Projets Arduino'],
} as const;
