import { JourneyMilestone, ContactInfo } from '../types';

export const journeyMilestones: JourneyMilestone[] = [
  {
    year: '2023',
    title: 'Baccalauréat T2',
    institution: 'Lycée Seydina Limamou Laye — Sénégal',
    description: 'Baccalauréat technique en électrotechnique et électronique.',
    keyLearnings: ['Électronique', 'Électrotechnique', 'Automatisme'],
    status: 'Validé',
  },
  {
    year: '2023–2024',
    title: 'BTS électrotechnique',
    institution: 'Lycée polyvalent La Briquerie — Thionville',
    description: 'Formation en électrotechnique.',
    keyLearnings: ['Installations électriques', 'Lecture de schémas'],
    status: 'Formation',
  },
  {
    year: '2025–2026',
    title: '1re année de BUT GEII',
    institution: 'IUT du Havre — Génie Électrique et Informatique Industrielle',
    description:
      'Première année consacrée aux fondamentaux du GEII : électronique, énergie, automatisme, informatique embarquée, métrologie et outils scientifiques.',
    keyLearnings: [
      'Électronique analogique et numérique',
      'Automatisme et informatique embarquée',
      'Métrologie, capteurs et instrumentation',
      'Année validée — 60 ECTS',
    ],
    status: 'Validé',
  },
  {
    year: '2026–2027',
    title: 'BUT GEII — 2e année en cours',
    institution: 'IUT d’Évry Val d’Essonne — parcours ESE',
    description:
      'Poursuite du BUT GEII à l’IUT d’Évry Val d’Essonne. Je suis actuellement en 2e année, dans le parcours Électronique et Systèmes Embarqués (ESE).',
    keyLearnings: [
      'Programmation sur microcontrôleurs',
      'VHDL et logique programmable',
      'Communications entre périphériques',
      'Projets et travaux pratiques orientés systèmes embarqués',
    ],
    status: 'En cours',
  },
];

export const journeyOptions: JourneyMilestone[] = [
  {
    year: '2027–2028',
    title: 'BUT3 GEII en alternance',
    institution: 'Parcours Électronique et Systèmes Embarqués (ESE)',
    description: 'Poursuivre le BUT en troisième année à partir de septembre 2027, avec une alternance de 12 mois.',
    keyLearnings: [
      'Consolider mes compétences en GEII',
      'Développer mon autonomie en entreprise',
    ],
    isFuture: true,
    status: 'Objectif',
  },
  {
    year: '2027–2030',
    title: 'Cycle ingénieur en apprentissage',
    institution: 'Électronique et systèmes embarqués / Génie électrique',
    description: 'Intégrer une école d’ingénieurs dès septembre 2027, sous réserve d’admission, avec une alternance de 36 mois.',
    keyLearnings: [
      'Approfondir la conception et la validation de systèmes',
      'Évoluer vers des missions d’ingénierie',
    ],
    isFuture: true,
    status: 'Objectif',
  },
];

export const profileInfo: ContactInfo = {
  email: 'ismailatra02@gmail.com',
  linkedin: 'https://linkedin.com/in/ismaila-traore-3658b72b9',
  github: 'https://github.com/ismailatra02-beep',
};
