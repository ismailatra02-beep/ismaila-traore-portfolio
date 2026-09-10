export interface BeggJobFeature {
  title: string;
  description: string;
  iconName: 'Users' | 'Briefcase' | 'FileCheck' | 'Clock' | 'Coins' | 'LayoutDashboard';
}

export interface BeggJobValue {
  term: string;
  meaning: string;
  description: string;
}

export const beggJobData = {
  name: 'BËGG JOB',
  category: 'Plateforme B2B • Travail temporaire • Produit numérique',
  status: 'Projet entrepreneurial en développement',
  badge: 'Sénégal 🇸🇳 • Projet en développement',
  shortDescription:
    'BËGG JOB est un projet de plateforme sénégalaise de mise à disposition de personnel temporaire, pensé pour aider les entreprises à répondre plus rapidement à leurs besoins ponctuels.',
  complementaryDescription:
    'Le projet vise aussi à rendre plus lisibles, pour les travailleurs, les informations liées aux missions, aux contrats, aux heures travaillées, à la rémunération et aux droits.',
  slogan: '« Liggéey ci sa loxo »',
  geographicScope: 'Sénégal d’abord, puis expansion régionale.',
  sectors: [
    'Restauration',
    'Commerce de détail',
    'Logistique',
    'Événementiel',
    'Industrie',
    'BTP',
    'Services',
  ],
  roles: [
    'Conception du concept et du produit',
    'Réflexion sur le modèle économique',
    'Définition des parcours entreprise / travailleur',
    'Architecture fonctionnelle de la plateforme',
    'Réflexion UX/UI',
    'Structuration des fonctionnalités',
    'Stratégie de lancement',
    'Réflexion sur la mise en relation entre entreprises et travailleurs',
    'Développement et amélioration progressive de la plateforme',
  ],
  problem: {
    title: 'LE PROBLÈME',
    summary:
      'Les entreprises peuvent avoir besoin de personnel rapidement pour quelques heures, quelques jours ou une mission ponctuelle. Dans les méthodes traditionnelles, la recherche peut être lente, informelle et difficile à suivre.',
    workerPoints: [
      'La mission précise et son périmètre',
      'Le contrat et son cadre d’engagement',
      'Les horaires et les heures réellement effectuées',
      'La rémunération exacte et les délais de paiement',
      'Les droits associés à la mission',
    ],
  },
  solution: {
    title: 'LA SOLUTION',
    summary:
      'BËGG JOB centralise le processus dans une plateforme permettant aux entreprises de publier ou gérer leurs besoins en personnel et aux travailleurs de recevoir et suivre leurs missions.',
  },
  features: [
    {
      title: 'Mise en relation',
      description: 'Mise en relation entre les besoins des entreprises et les travailleurs disponibles.',
      iconName: 'Users',
    },
    {
      title: 'Missions',
      description: 'Centralisation et suivi des missions depuis une même interface.',
      iconName: 'Briefcase',
    },
    {
      title: 'Contrats',
      description: 'Centralisation des informations contractuelles liées aux missions.',
      iconName: 'FileCheck',
    },
    {
      title: 'Heures',
      description: 'Suivi des heures réalisées avec un historique associé à chaque mission.',
      iconName: 'Clock',
    },
    {
      title: 'Rémunération',
      description: 'Présentation claire de la rémunération prévue pour chaque mission.',
      iconName: 'Coins',
    },
    {
      title: 'Tableau de bord entreprise',
      description: 'Gestion des besoins et du personnel depuis une interface centralisée.',
      iconName: 'LayoutDashboard',
    },
  ] as BeggJobFeature[],
  values: [
    {
      term: 'JUB',
      meaning: 'Transparence',
      description: 'Favoriser une relation de confiance entre l’entreprise et le travailleur.',
    },
    {
      term: 'JUBAL',
      meaning: 'Rendre les choses claires',
      description: 'Rendre les informations importantes d’une mission plus claires et plus faciles à suivre.',
    },
    {
      term: 'JUBANTI',
      meaning: 'Corriger et améliorer',
      description: 'Améliorer progressivement l’expérience du travail temporaire, d’abord au Sénégal.',
    },
  ] as BeggJobValue[],
  tags: [
    'Conception produit',
    'B2B',
    'HR Tech',
    'Plateforme web',
    'UX/UI',
    'Entrepreneuriat',
    'Mise en relation',
    'Produit numérique',
  ],
};
