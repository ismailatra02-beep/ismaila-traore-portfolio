import { Project } from '../types';

export const projectsData: Project[] = [
  {
    id: 'robsen-f4-firmware',
    title: "Rob’SEN-F4 — Firmware STM32F411",
    category: 'Systèmes embarqués & firmware',
    tagline: 'Premières briques firmware sur STM32F411',
    description: "Développement des premières briques d’un firmware en C pour STM32F411 : configuration des périphériques, GPIO et liaison série de débogage.",
    fullDescription: "Un travail centré sur les bases d’un firmware embarqué : démarrer la cible, configurer les périphériques essentiels et vérifier le fonctionnement de la carte sans masquer le matériel derrière une couche logicielle lourde.",
    image: '/images/project-stm32.webp',
    technologies: ['STM32F411', 'C', 'GPIO', 'UART', 'Registres'],
    features: [
      'Configuration des registres RCC et GPIO',
      'Pilotage de la LED utilisateur sur PA5',
      'Mise en place d’une liaison série de débogage',
      'Organisation des modules GPIO et UART',
    ],
    architecture: [
      'Cible : STM32F411 — ARM Cortex-M4',
      'Carte : Rob’SEN-F4',
      'Validation : LED utilisateur et retour série'
    ],
    status: 'Terminé',
    date: '2025',
    caseStudy: {
      context: "Ce projet fait partie de mon travail autour de la carte Rob’SEN-F4. Je voulais comprendre ce qui se passe réellement entre le code C et les périphériques du STM32, plutôt que de rester uniquement au niveau des fonctions haut niveau.",
      objective: "Obtenir un démarrage propre de la carte, piloter un GPIO et disposer d’un canal UART minimal pour vérifier rapidement que le firmware s’exécute correctement.",
      role: "J’ai travaillé sur la configuration du microcontrôleur, l’organisation des premiers modules matériels et la mise au point du firmware.",
      contributions: [
        {
          title: 'Accès aux registres',
          detail: "Création et utilisation d’un en-tête de registres STM32F4 pour manipuler directement les périphériques nécessaires au démarrage."
        },
        {
          title: 'GPIO utilisateur',
          detail: "Activation de l’horloge du port A et configuration de PA5 afin de piloter la LED de la carte."
        },
        {
          title: 'UART de débogage',
          detail: "Mise en place d’une sortie série simple afin d’observer le démarrage et de faciliter le débogage du firmware."
        },
        {
          title: 'Organisation du firmware',
          detail: "Séparation des briques matérielles dans des fichiers dédiés afin de garder une base lisible et réutilisable."
        }
      ],
      flow: [
        { label: 'Reset', detail: 'Démarrage du STM32F411' },
        { label: 'RCC', detail: 'Activation des horloges utiles' },
        { label: 'GPIO', detail: 'Configuration de la LED sur PA5' },
        { label: 'Liaison série', detail: 'Initialisation du canal de débogage' },
        { label: 'Validation', detail: 'Retour série + test LED' }
      ],
      technicalChoices: [
        {
          label: 'Microcontrôleur',
          value: 'STM32F411',
          detail: 'ARM Cortex-M4'
        },
        {
          label: 'Sortie LED',
          value: 'PA5',
          detail: 'GPIO utilisateur'
        },
        {
          label: 'Débogage série',
          value: 'UART / USART',
          detail: 'Retour série de validation'
        },
        {
          label: 'Approche',
          value: 'Accès aux registres',
          detail: 'Configuration directe des périphériques utilisés'
        }
      ],
      result: "Le firmware de base permet de valider le démarrage de la carte, le pilotage d’un GPIO et un retour série de débogage. Cette base peut ensuite être étendue avec d’autres périphériques.",
      learnings: [
        'Mieux comprendre le rôle des registres RCC, GPIO et USART.',
        'Relier une configuration logicielle à une broche physique de la carte.',
        'Structurer un petit firmware pour pouvoir l’étendre sans tout réécrire.'
      ],
      note: "L’image de couverture est illustrative. Les informations techniques présentées ici correspondent au travail réalisé sur la cible STM32F411."
    }
  },
  {
    id: 'vhdl-ripple-adder',
    title: 'Additionneur 4 bits sur FPGA en VHDL',
    category: 'Logique programmable & VHDL',
    tagline: 'Du demi-additionneur à une architecture structurale 4 bits',
    description: "Conception en VHDL d’un demi-additionneur, d’un additionneur complet puis d’un additionneur 4 bits par association structurelle de quatre blocs FA.",
    fullDescription: "Le projet m’a permis de passer d’une fonction logique élémentaire à une architecture hiérarchique complète, en validant chaque brique avec un banc de test avant de les assembler.",
    image: '/images/project-fpga.webp',
    technologies: ['VHDL', 'FPGA', 'Basys 2', 'Banc de test', 'Logique numérique'],
    features: [
      'Demi-additionneur HA',
      'Additionneur complet FA',
      'Additionneur 4 bits à propagation de retenue',
      'Description structurelle par instanciation de composants',
      'Validation par bancs de test'
    ],
    architecture: [
      'HA : S = A XOR B, C = A AND B',
      'Ripple_Adder : quatre blocs FA en cascade',
      'Propagation de la retenue de l’entrée i3 jusqu’à la sortie c'
    ],
    status: 'Terminé',
    date: '2026',
    caseStudy: {
      context: "Ce travail a été réalisé dans le cadre de l’apprentissage du VHDL et de la conception logique sur FPGA. L’intérêt n’était pas seulement d’obtenir une addition, mais de comprendre comment construire un circuit plus grand à partir de blocs simples déjà validés.",
      objective: "Construire progressivement un additionneur 4 bits : d’abord un demi-additionneur, puis un additionneur complet, puis une architecture structurelle composée de quatre FA reliés par leurs retenues.",
      role: "J’ai écrit les entités VHDL, préparé les bancs de test et vérifié le comportement logique des différentes briques avant leur assemblage.",
      contributions: [
        {
          title: 'Demi-additionneur HA',
          detail: "Implémentation d’un bloc à deux entrées i1/i2 avec une sortie somme s et une retenue c."
        },
        {
          title: 'Banc de test du HA',
          detail: "Validation des quatre combinaisons 00, 01, 10 et 11, appliquées successivement pendant 10 ns chacune."
        },
        {
          title: 'Additionneur complet FA',
          detail: "Utilisation du bloc d’addition complet comme brique réutilisable pour construire l’étage 4 bits."
        },
        {
          title: 'Ripple_Adder 4 bits',
          detail: "Instanciation de quatre FA (FA0 à FA3) avec propagation de la retenue entre chaque étage."
        }
      ],
      flow: [
        { label: 'i1 / i2', detail: 'Deux mots de 4 bits' },
        { label: 'FA0', detail: 'Bit 0 + retenue i3' },
        { label: 'FA1', detail: 'Propagation c1' },
        { label: 'FA2', detail: 'Propagation c2' },
        { label: 'FA3', detail: 'Bit 3 + propagation c3' },
        { label: 's / c', detail: 'Somme 4 bits + retenue finale' }
      ],
      technicalChoices: [
        {
          label: 'Description',
          value: 'VHDL structurel',
          detail: 'Assemblage de composants'
        },
        {
          label: 'Entrées',
          value: 'i1, i2 : 4 bits',
          detail: 'Vecteurs std_logic_vector'
        },
        {
          label: 'Retenue',
          value: 'i3 → c1 → c2 → c3 → c',
          detail: 'Propagation de retenue (ripple carry)'
        },
        {
          label: 'Carte pédagogique',
          value: 'Basys 2',
          detail: 'Support FPGA du TP'
        }
      ],
      result: "Les blocs élémentaires sont validés par simulation, puis réutilisés dans l’architecture 4 bits. Le projet montre surtout la logique de conception hiérarchique : vérifier une brique simple, puis l’intégrer dans un circuit plus complet.",
      learnings: [
        'Écrire un banc de test simple et systématique.',
        'Comprendre la différence entre description comportementale et structurelle.',
        'Visualiser la propagation d’une retenue dans une chaîne d’additionneurs.'
      ],
      note: "La couverture FPGA sert d’illustration visuelle ; le contenu de la fiche décrit le travail VHDL réellement réalisé."
    }
  },
  {
    id: 'rslang-robsen-ide',
    title: "RSLang — IDE pour cartes embarquées",
    category: 'Outils embarqués & développement',
    tagline: 'Un langage simple et une interface PC pour piloter des cartes',
    description: "Développement de RSLang et d’un IDE de bureau permettant d’écrire des instructions simples puis de les envoyer vers des cartes Arduino, STM32 et ESP32.",
    fullDescription: "RSLang est un projet personnel autour de la programmation de cartes embarquées. L’idée est de rendre certaines manipulations matérielles plus directes grâce à une syntaxe dédiée et une interface PC qui centralise l’écriture, l’envoi et le retour des commandes.",
    image: '/images/project-rslang.svg',
    technologies: ['RSLang', 'Python', 'Tkinter', 'Arduino', 'STM32', 'ESP32'],
    features: [
      'Syntaxes dédiées aux entrées/sorties',
      'Lecture de valeurs analogiques et numériques',
      'Commandes PWM et capteur ultrason',
      'IDE de bureau avec console série',
      'Communication avec plusieurs familles de cartes'
    ],
    architecture: [
      'PC : IDE Tkinter + interprétation des commandes',
      'Liaison série : échange avec le firmware de la carte',
      'Cibles : Arduino Uno, STM32 et ESP32'
    ],
    status: 'En cours',
    date: '2026',
    caseStudy: {
      context: "Ce projet est né de mes essais autour des cartes embarquées. Au lieu de répéter les mêmes manipulations depuis plusieurs outils, j’ai commencé à construire un petit langage et une interface qui regroupent les commandes utiles dans un même environnement.",
      objective: "Pouvoir écrire une instruction simple côté PC, l’interpréter, puis la transmettre à la carte afin de piloter ou lire un périphérique sans modifier toute l’interface à chaque nouvelle fonction.",
      role: "Je développe la syntaxe de RSLang, l’interface Tkinter et la logique d’échange série avec les firmwares des différentes cartes.",
      contributions: [
        {
          title: 'Syntaxe RSLang',
          detail: "Ajout de commandes comme PE/PS, LIRE, SI, TANTQ, PWM et USONIC pour couvrir des usages courants."
        },
        {
          title: 'IDE de bureau',
          detail: "Création d’une interface Tkinter avec zone de travail et console pour envoyer les instructions et observer les réponses."
        },
        {
          title: 'Shell pour Arduino Uno',
          detail: "Mise en place de commandes série telles que SET, GET, AREAD, PARLE et USONIC."
        },
        {
          title: 'Ouverture multi-cartes',
          detail: "Le projet est pensé pour conserver une logique commune entre Arduino Uno, STM32 et ESP32 tout en adaptant le firmware cible."
        }
      ],
      flow: [
        { label: 'RSLang', detail: 'Instruction écrite dans l’IDE' },
        { label: 'Analyse', detail: 'Interprétation de la commande' },
        { label: 'Série', detail: 'Transmission vers la carte' },
        { label: 'Firmware', detail: 'Exécution sur la cible' },
        { label: 'Retour', detail: 'Valeur ou état renvoyé à l’IDE' }
      ],
      technicalChoices: [
        {
          label: 'Interface PC',
          value: 'Python / Tkinter',
          detail: 'Application de bureau légère'
        },
        {
          label: 'Communication',
          value: 'Port série',
          detail: 'Échanges commande / réponse'
        },
        {
          label: 'Arduino Uno',
          value: '115 200 bauds',
          detail: 'Configuration du shell série'
        },
        {
          label: 'Cibles',
          value: 'UNO · STM32 · ESP32',
          detail: 'Architecture prévue pour plusieurs cartes'
        }
      ],
      result: "Le projet dispose déjà d’une base utilisable : une syntaxe dédiée, un IDE de bureau et un shell de commandes pour Arduino Uno. Je poursuis son évolution pour rendre le langage plus cohérent et étendre progressivement le support des cartes.",
      learnings: [
        'Concevoir une petite grammaire orientée vers un usage matériel concret.',
        'Faire dialoguer une application PC et un firmware embarqué.',
        'Penser l’architecture d’un outil pour qu’il puisse évoluer vers plusieurs cibles.'
      ],
      note: "Projet en cours : la fiche distingue volontairement ce qui fonctionne déjà de ce qui reste à développer."
    }
  }
];
