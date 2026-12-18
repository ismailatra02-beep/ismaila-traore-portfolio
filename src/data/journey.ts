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
  {
    year: '2027–2028',
    title: 'Poursuite possible : 3e année de BUT en alternance',
    institution: 'Parcours ESE — rentrée de septembre 2027',
    description:
      'En cas de poursuite du BUT GEII, consolider l’expérience de terrain grâce à une alternance dans les domaines de l’électronique, de l’électrotechnique ou de l’informatique industrielle.',
    keyLearnings: [
      'Mettre les acquis du BUT au service de projets industriels',
      'Développer l’autonomie technique en entreprise',
      'Renforcer la conception, la mise au point et la validation',
    ],
    isFuture: true,
    status: 'Objectif',
  },
  {
    year: 'Après le BUT',
    title: 'Poursuite vers un cursus d’ingénieur',
    institution: 'Électronique & systèmes embarqués',
    description:
      'Objectif à moyen terme : poursuivre vers une formation d’ingénieur afin d’approfondir la conception électronique et le développement de systèmes embarqués.',
    keyLearnings: [
      'Approfondir l’électronique et l’embarqué',
      'Élargir l’expérience de conception et de validation',
      'Évoluer vers des projets industriels à forte composante technique',
    ],
    isFuture: true,
    status: 'Objectif de formation',
  },
];

export const profileInfo: ContactInfo = {
  email: 'ismailatra02@gmail.com',
  linkedin: 'https://linkedin.com/in/ismaila-traore-3658b72b9',
  github: 'https://github.com/ismailatra02-beep',
};
