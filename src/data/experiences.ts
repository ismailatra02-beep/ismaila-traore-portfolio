export const professionalExperiences = [
  {
    id: 'fclec',
    company: 'FCLEC — Gentilly',
    logo: '/images/logos/logo-fclec.png',
    role: 'Technicien électricien stagiaire',
    date: 'Janvier – mars 2027',
    status: 'Stage prévu',
    upcoming: true,
    domain: 'Électrotechnique · IRVE · Distribution électrique',
    bullets: [
      'Découvrir les études et travaux liés aux infrastructures de recharge de véhicules électriques et aux colonnes montantes.',
      'Participer à l’exploitation de plans AutoCAD, au dimensionnement des canalisations et au choix des protections.',
      'Appuyer les travaux de câblage, de pose de matériels et de raccordement électrique.',
    ],
    technologies: ['AutoCAD', 'IRVE', 'Distribution', 'Protections électriques'],
  },
  {
    id: 'citeos',
    company: 'Citeos (VINCI Energies)',
    logo: '/images/logos/logo-citeos.png',
    role: 'Stagiaire technicien électrotechnicien',
    date: 'Mai – juin 2024 · 8 semaines',
    status: 'Stage réalisé',
    upcoming: false,
    domain: 'Réseaux électriques · Éclairage public · Maintenance',
    bullets: [
      'Participation aux interventions de maintenance et de déploiement sur les réseaux électriques et les systèmes d’éclairage public.',
      'Lecture de schémas électriques, aide au raccordement d’armoires et au diagnostic de pannes sur le terrain.',
    ],
    technologies: ['Maintenance', 'Éclairage public', 'Schémas', 'Diagnostic électrique'],
  },
] as const;
