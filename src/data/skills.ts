import { SkillCategory } from '../types';

export const skillsData: SkillCategory[] = [
  {
    id: 'embedded',
    title: 'Systèmes embarqués',
    subtitle: 'Microcontrôleurs & firmware',
    iconName: 'Cpu',
    skills: [
      'STM32 (ARM Cortex-M)',
      'Arduino (Uno, Mega 2560)',
      'Firmware en C',
      'GPIO',
      'Timers & interruptions',
    ],
    description:
      'Compétences mobilisées en projets et travaux pratiques autour de la programmation de microcontrôleurs et de leurs périphériques.',
  },
  {
    id: 'electronics',
    title: 'Électronique',
    subtitle: 'Analogique & numérique',
    iconName: 'CircuitBoard',
    skills: [
      'Électronique analogique',
      'Électronique numérique',
      'Capteurs & métrologie',
      'Oscilloscope & GBF',
      'Mesures & validation',
    ],
    description:
      'Analyse et validation expérimentale de circuits et de signaux, avec utilisation d’instruments de laboratoire.',
  },
  {
    id: 'programming',
    title: 'Programmation',
    subtitle: 'C & outils logiciels',
    iconName: 'Code2',
    skills: [
      'Langage C',
      'Python',
      'Tkinter',
      'Algorithmique',
      'Git & GitHub',
    ],
    description:
      'Développement de programmes embarqués et d’outils de bureau pour piloter, tester ou automatiser des systèmes.',
  },
  {
    id: 'fpga',
    title: 'FPGA & logique numérique',
    subtitle: 'VHDL & simulation',
    iconName: 'Binary',
    skills: [
      'VHDL',
      'Logique combinatoire',
      'Conception structurelle',
      'Bancs de test',
      'DE0 / DE10-Nano',
    ],
    description:
      'Conception et vérification de blocs logiques en VHDL, de la fonction élémentaire à l’assemblage structurel.',
  },
  {
    id: 'protocols',
    title: 'Communications',
    subtitle: 'Bus & liaisons série',
    iconName: 'Network',
    skills: [
      'UART / USART',
      'I²C',
      'Liaison série PC–carte',
    ],
    description:
      'Mise en œuvre de liaisons de communication entre microcontrôleurs, périphériques et outils de supervision.',
  },
  {
    id: 'tools',
    title: 'Outils & environnements',
    subtitle: 'IDE, simulation & instrumentation',
    iconName: 'Wrench',
    skills: [
      'STM32CubeIDE',
      'VS Code',
      'ModelSim / Quartus II / TimeQuest',
      'PSIM',
      'GitHub',
    ],
    description:
      'Environnements utilisés pour programmer, simuler, documenter et vérifier les projets réalisés en formation ou à titre personnel.',
  },
];
