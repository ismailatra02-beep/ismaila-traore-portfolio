import { Project } from '../types';

export const projectsData: Project[] = [
  {
    id: 'sae3-robot-suiveur-ligne',
    title: 'Robot autonome suiveur de ligne — SAE3',
    category: 'Robotique & systèmes embarqués',
    tagline: 'De la détection optique au pilotage asservi des roues',
    description: 'Conception en binôme d’un robot mobile : carte de détection B04 à quatre capteurs CNY70, acquisition ADS1115, programmation AVR et régulation des moteurs à courant continu.',
    fullDescription: 'Projet de BUT2 GEII associant électronique analogique, conception de PCB, acquisition numérique, programmation embarquée et contrôle-commande.',
    image: '/images/sae3-robot.webp',
    imageCaption: 'Robot en essai — image extraite de la démonstration',
    imageFit: 'cover',
    demoVideo: {
      src: '/videos/sae3-demonstration.mp4',
      caption: 'Essai réel du robot sur une piste noire : déplacement et passage d’une courbe. Extrait de 15 secondes, décembre 2026.',
    },
    technologies: ['Arduino Mega 2560', 'C/C++', 'CNY70', 'ADS1115', 'PWM', 'I²C', 'PI', 'WinTypon'],
    features: [
      'Dimensionnement de quatre voies optiques et réalisation du circuit imprimé B04',
      'Acquisition des tensions par ADS1115 et seuil par capteur',
      'Traitement binaire de la position de la ligne',
      'Commande PWM indépendante de deux moteurs à courant continu',
      'Mesure de vitesse par encodeurs et correction PI',
    ],
    status: 'En cours',
    date: '2026–2027',
    codeSnippet: {
      language: 'C++',
      filename: 'SAE3_PI_Recentrage_Vitesses_Reglables.ino',
      code: `float correcteurPI(float erreur, float Kp, float Ki,
                  float &integrale, float deltaT) {
    float uBrut = Kp * erreur + integrale;
    float commande = constrain(uBrut, 0.0f, 100.0f);
    bool saturationHaute = (uBrut >= 100.0 && erreur > 0.0);
    bool saturationBasse = (uBrut <= 0.0 && erreur < 0.0);
    if (!saturationHaute && !saturationBasse)
        integrale += Ki * deltaT * erreur;
    return commande;
}`
    },
    caseStudy: {
      context: 'Cette SAE3 de deuxième année de BUT GEII à l’IUT d’Évry est réalisée en binôme. Elle consiste à concevoir et intégrer les sous-systèmes électroniques et logiciels d’un robot capable de suivre une ligne noire sur fond clair.',
      objective: 'Détecter la position de la ligne par quatre voies optiques, déterminer des consignes de vitesse et commander les deux moteurs de manière indépendante afin de recentrer le robot.',
      role: 'En binôme, j’ai contribué à la caractérisation des capteurs, au dimensionnement électronique, au routage et aux vérifications de la carte B04, ainsi qu’au développement et aux essais du programme embarqué de suivi de ligne et de commande moteur.',
      contributions: [
        {
          title: 'Conception de la carte de détection B04',
          detail: 'Étude du phototransistor et de la LED infrarouge du CNY70 ; dimensionnement des résistances, réglage par potentiomètre PT204 et routage des quatre voies sous WinTypon. La carte définitive distribue les signaux AIN0 à AIN3 vers le convertisseur.'
        },
        {
          title: 'Acquisition et calibrage noir/blanc',
          detail: 'Relevés de tension à différentes distances, comparaison des contrastes, seuils individuels, lecture des quatre entrées de l’ADS1115 via I²C. Le mot de détection sur quatre bits encode le noir à 1 et le blanc à 0.'
        },
        {
          title: 'Programmation embarquée et trajectoire',
          detail: 'Développement sur Arduino Mega 2560 en C/C++ : états des capteurs, détermination de la position, consignes gauche/droite différentielles et logique de recherche de la ligne en cas de perte.'
        },
        {
          title: 'Commande des moteurs et asservissement',
          detail: 'Configuration des timers 3 et 4 pour la PWM, exploitation des impulsions d’encodeurs par interruptions, calcul de vitesse et mise en œuvre de correcteurs PI indépendants avec limitation de la commande et anti-saturation de l’intégrale.'
        },
        {
          title: 'Vérifications et mise au point',
          detail: 'Contrôles de continuité et d’isolement sur la carte fabriquée, contrôle de l’écartement des capteurs centraux, essais de lecture analogique et binaire puis essais progressifs de recentrage et de régulation des roues.'
        },
      ],
      flow: [
        { label: 'Piste noir/blanc', detail: 'Réflectivité du sol' },
        { label: '4 CNY70', detail: 'Tensions analogiques' },
        { label: 'ADS1115', detail: 'Conversion et lecture I²C' },
        { label: 'Mega 2560', detail: 'Mot binaire → consignes de vitesse' },
        { label: 'PI des roues', detail: 'Comparaison consigne / vitesse mesurée' },
        { label: 'PWM et moteurs', detail: 'Commande des deux roues' },
        { label: 'Encodeurs', detail: 'Mesure de vitesse renvoyée aux PI' },
      ],
      technicalChoices: [
        { label: 'Détection', value: '4 × CNY70', detail: 'R1 = 100 Ω, R2 = 24 kΩ, PT204 = 200 kΩ' },
        { label: 'CAN externe', value: 'ADS1115 · I²C', detail: 'Quatre voies analogiques ; adresse 0x48' },
        { label: 'Microcontrôleur', value: 'ATmega2560 / Arduino Mega', detail: 'Programmation C/C++, registres et interruptions' },
        { label: 'Commande', value: 'PWM + PI de vitesse', detail: 'Deux moteurs à courant continu, retour encodeurs' },
      ],
      evidence: [
        { image: '/images/sae3-architecture.webp', alt: 'Architecture fonctionnelle avec capteurs, conversion, microcontrôleur, correcteurs de vitesse, PWM, moteurs et retour des encodeurs', caption: 'Schéma fonctionnel initial : détection, décision, action et retour des encodeurs. Le bloc PID représente l’architecture générale ; le programme de mise au point utilise des correcteurs PI.' },
        { image: '/images/sae3-cny70-schema.webp', alt: 'Schéma électrique d’une voie CNY70 avec résistance d’émission et résistance de tirage réglable', caption: 'Schéma d’une voie optique CNY70 : alimentation, polarisation et sortie analogique.' },
        { image: '/images/sae3-b04.webp', alt: 'Typon du circuit imprimé B04', caption: 'Typon de la carte B04 — routage des quatre voies optiques.' },
        { image: '/images/sae3-mesures.webp', alt: 'Quatre courbes de mesure des tensions noir et blanc en fonction de la distance', caption: 'Caractérisation initiale des quatre capteurs : comparaison des tensions noir/blanc et des seuils selon la distance.' },
      ],
      result: 'La réalisation et les essais de la carte B04 ont confirmé la continuité de toutes les liaisons, l’absence de court-circuit, la conformité de l’écartement des capteurs centraux (< 20 mm) et le fonctionnement des quatre voies optiques et de l’acquisition ADS1115. Les essais de recentrage et d’asservissement ont permis d’affiner le programme. La vidéo montre un essai de déplacement sur une piste noire avec passage d’une courbe ; la validation exhaustive du suivi autonome reste à finaliser.',
      learnings: [
        'Relier le comportement physique d’un capteur au dimensionnement électrique et au traitement numérique.',
        'Vérifier un circuit imprimé fabriqué par des mesures, et non uniquement à partir du schéma.',
        'Comprendre les interactions entre acquisition, algorithme de trajectoire, consignes de vitesse et commande des moteurs.',
        'Distinguer validation d’un sous-système et validation complète du robot.',
      ],
      note: 'Projet réalisé en binôme. La photo et la vidéo montrent le robot réel ; les autres visuels sont des extraits ciblés du compte rendu SAE3. La mise au point du suivi et de l’asservissement se poursuit.'
    }
  },
  {
    id: 'vhdl-ripple-adder',
    githubUrl: 'https://github.com/ismailatra02-beep/ismaila-traore-portfolio/tree/main/projects/vhdl-fpga',
    title: 'Conception de systèmes numériques sur FPGA',
    category: 'Logique programmable & VHDL',
    tagline: 'De la logique combinatoire à une chaîne d’acquisition et d’affichage sur FPGA',
    description: 'Conception, simulation et implantation de circuits VHDL sur DE0 et DE10-Nano : additionneurs, logique séquentielle, pilotage d’afficheurs multiplexés et acquisition analogique.',
    fullDescription: 'Travaux pratiques de BUT2 GEII, parcours Électronique et Systèmes Embarqués, menés en novembre et décembre 2026. La démarche associe modélisation matérielle, simulation fonctionnelle, synthèse, analyse temporelle, programmation du FPGA et essais sur carte.',
    image: '/images/fpga-de0.webp',
    imageCaption: 'Carte DE0 — photographie réelle pendant les essais',
    imageFit: 'cover',
    technologies: ['VHDL', 'Cyclone III', 'Cyclone V', 'Quartus II', 'ModelSim', 'TimeQuest', 'DE0', 'DE10-Nano', '74HC595', 'ADC 12 bits'],
    features: [
      'Additionneurs à propagation de retenue paramétrables et décodeur 7 segments',
      'Bascules D, registres, compteurs et diviseurs de fréquence',
      'Simulation fonctionnelle, synthèse et analyse des ressources RTL',
      'Transmission série 16 bits et multiplexage de quatre afficheurs',
      'Acquisition analogique et affichage des codes numériques sur DE10-Nano'
    ],
    status: 'Terminé',
    date: '2026',
    caseStudy: {
      context: 'Travaux pratiques de conception numérique réalisés en BUT2 GEII à l’IUT d’Évry, de novembre à décembre 2026. La première partie porte sur les circuits combinatoires et séquentiels sur Cyclone III (DE0). La seconde prolonge ce travail par l’intégration d’un shield Arduino multifonction sur Cyclone V (DE10-Nano).',
      objective: 'Concevoir des fonctions numériques réutilisables en VHDL, vérifier leur comportement par simulation, les implanter sur FPGA et intégrer une interface d’affichage ainsi qu’une chaîne d’acquisition analogique.',
      role: 'J’ai écrit les descriptions VHDL et les bancs de test, analysé les schémas RTL et rapports de compilation, préparé le brochage et les contraintes temporelles, programmé les cartes et confronté les résultats attendus aux observations expérimentales.',
      contributions: [
        { title: 'Logique combinatoire', detail: 'Réalisation du demi-additionneur HA, de l’additionneur complet FA, de l’additionneur à propagation de retenue et du décodeur 7 segments. Étude d’une architecture paramétrable et réutilisation des composants.' },
        { title: 'Logique séquentielle', detail: 'Conception d’une bascule D, de registres parallèle et à décalage, de compteurs modulo M et d’un diviseur de fréquence. Simulation du diviseur pour DIV = 6, puis utilisation de l’horloge de 50 MHz sur la DE0.' },
        { title: 'Simulation, synthèse et analyse', detail: 'Vérification des vecteurs d’essai sous ModelSim ; lecture des vues RTL et des rapports de ressources sous Quartus II. Affectation des broches, programmation JTAG et analyse des marges temporelles avec TimeQuest.' },
        { title: 'Pilotage du shield multifonction', detail: 'Étude des deux 74HC595 montés en cascade. Construction de trames série de 16 bits, génération des signaux DS, SHCP et STCP et balayage des quatre afficheurs à sept segments.' },
        { title: 'Intégration du pilote décimal', detail: 'Assemblage des modules BCD_conv, Frame_builder et HC595_driver dans MF_display ; réalisation d’une enveloppe de test avec compteur de 0 à 9999 et observation de son incrémentation sur le shield.' },
        { title: 'Acquisition analogique et diagnostic', detail: 'Intégration du contrôleur ADC 12 bits et raccordement du canal CH0 au pilote d’affichage. Essais de variation du potentiomètre puis ajout de comparateurs pour commander les LED à partir des boutons. L’absence de variation sur CH1 a orienté le diagnostic, sans résolution démontrée.' }
      ],
      flow: [
        { label: 'Source numérique', detail: 'Compteur de test ou canal CH0 de l’ADC' },
        { label: 'BCD_conv', detail: 'Conversion binaire vers BCD' },
        { label: 'Frame_builder', detail: 'Sélection du chiffre et codage des segments' },
        { label: 'HC595_driver', detail: 'Transmission série, décalage et validation de trame' },
        { label: '2 × 74HC595', detail: 'Sorties parallèles du shield' },
        { label: 'Afficheur', detail: 'Multiplexage de quatre chiffres' }
      ],
      technicalChoices: [
        { label: 'Plateformes', value: 'DE0 / DE10-Nano', detail: 'Cyclone III et Cyclone V 5CSEBA6U23I7' },
        { label: 'Horloge principale', value: '50 MHz · 20 ns', detail: 'Diviseur prévu pour un comptage à 4 Hz sur DE10-Nano' },
        { label: 'Transmission', value: '16 bits · 2 × 74HC595', detail: 'DS (données), SHCP (décalage) et STCP (validation)' },
        { label: 'Acquisition', value: 'LTC2308 · 12 bits', detail: 'Codes de 0 à 4095 ; canal CH0 pour le potentiomètre' },
        { label: 'Ressources', value: '100 ALM · 60 registres', detail: 'Compilation complète de MF_display_test : environ 0,24 % des ALM disponibles' },
        { label: 'Analyse temporelle', value: 'Setup +5,942 ns · hold +0,526 ns', detail: 'Horloge 50 MHz, modèle Slow −40 °C ; marges positives sur les chemins analysés, interfaces non intégralement contraintes' }
      ],
      evidence: [
        { image: '/images/fpga-rtl-adder.webp', alt: 'Vue RTL d’un additionneur 4 bits à quatre blocs FA', caption: 'Architecture RTL de l’additionneur 4 bits : quatre blocs FA et propagation de la retenue.' },
        { image: '/images/fpga-divider-modelsim.webp', alt: 'Chronogramme ModelSim du diviseur de fréquence avec DIV égal à 6 : horloge, reset et sortie divisée', caption: 'Simulation ModelSim du diviseur de fréquence pour DIV = 6 : la sortie change d’état toutes les trois périodes d’horloge (extrait des 260 premières ns).', wide: true },
        { image: '/images/fpga-adc-rtl.webp', alt: 'Vue RTL du module adc_test reliant le contrôleur ADC et le pilote d’affichage', caption: 'Intégration de l’ADC et du pilote MF_display, avant l’extension aux boutons.' },
        { image: '/images/fpga-de10-shield.webp', alt: 'Carte DE10-Nano équipée du shield affichant 4094', caption: 'Essai réel du potentiomètre sur DE10-Nano : code numérique maximal observé 4094.' },
        { image: '/images/fpga-timequest.webp', alt: 'Rapport TimeQuest Hold Summary, modèle Slow 1100 mV −40 °C : marges de 0,526 ns et 1,416 ns', caption: 'Analyse temporelle TimeQuest (modèle Slow −40 °C, hold) : marges positives sur l’horloge 50 MHz et l’horloge 4 Hz ; seuls les chemins contraints sont couverts.', wide: true }
      ],
      result: 'Les additionneurs ont été vérifiés en simulation et lors des essais sur DE0. Sur DE10-Nano, l’incrémentation du compteur a été observée sur l’afficheur. Les relevés du potentiomètre (0888, 3978, 4094) montrent la variation de la chaîne d’acquisition et d’affichage, sans caractérisation métrologique complète. L’extension de commande des LED via S1, S2 et S3 a été synthétisée, mais les LED sont restées allumées lors des essais : la validation matérielle de cette extension n’est pas acquise. L’analyse TimeQuest reste partielle pour les interfaces externes et l’horloge très lente.',
      learnings: [
        'Concevoir un système numérique hiérarchique, à partir de composants matériels réutilisables.',
        'Développer des bancs de test et interpréter les chronogrammes, les vues RTL et les rapports de ressources.',
        'Comprendre les contraintes d’horloge, de synchronisation et de multiplexage dans une architecture FPGA.',
        'Intégrer un périphérique externe, programmer une carte cible et diagnostiquer un écart entre simulation et essai réel.',
        'Distinguer validation fonctionnelle, synthèse réussie, analyse temporelle et validation expérimentale.'
      ],
      note: 'Travaux pratiques terminés en décembre 2026 ; les résultats et les limites expérimentales sont issus des deux comptes rendus. Les photographies et captures présentées proviennent des travaux réalisés.'
    }
  },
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
    id: 'rslang-robsen-ide',
    title: 'RSLang — langage en français, compilateur et machine virtuelle',
    category: 'Outils embarqués & développement',
    tagline: 'Écrire un programme en français sur PC, le compiler en bytecode et l’exécuter sur microcontrôleur',
    description: 'Projet personnel : un langage de programmation en français, un compilateur Python qui produit du bytecode, une machine virtuelle en C sur ATmega328P et un IDE de bureau pour écrire, compiler et téléverser.',
    fullDescription: 'RSLang permet d’écrire un programme avec des mots-clés en français (SI, TANTQ, ALLUMER, LIRE…), de le compiler sur PC en bytecode compact, puis de l’envoyer par liaison série à une carte qui l’exécute dans une machine virtuelle. Le projet couvre toute la chaîne : langage, compilateur, protocole de communication, firmware et interface.',
    image: '/images/logo-rslang.png',
    imageCaption: 'Logo officiel de RSLang',
    imageFit: 'contain',
    imageBackground: 'light',
    technologies: ['Python', 'Tkinter', 'C', 'ATmega328P', 'avr-gcc', 'Bytecode', 'UART', 'I²C', 'EEPROM', 'STM32'],
    features: [
      'Langage en français : SI / SINON, TANTQ, REPETE, variables et calculs',
      'Compilateur Python : lexer, parser, arbre syntaxique et génération de bytecode',
      'Machine virtuelle en C sur ATmega328P : 31 instructions',
      'Protocole série en trames avec CRC8 et téléversement acquitté',
      'IDE Tkinter : coloration, mise en forme des blocs, compilation et téléversement'
    ],
    architecture: [
      'PC : éditeur RSLang → lexer → parser → générateur de bytecode',
      'Liaison série : trames AA 55, CRC8, blocs de 32 octets acquittés',
      'Carte : machine virtuelle qui exécute le bytecode et pilote les périphériques'
    ],
    status: 'En cours',
    date: '2025–2026',
    codeSnippet: {
      language: 'RSLang → bytecode',
      filename: 'demo.rsl',
      code: `# Extrait du programme
MESURE = LIRE A0
SI MESURE > SEUIL
    ALLUMER LED
SINON
    ETEINDRE LED
FINSI
N = N + 1
ATTEND_MS 100

# Bytecode produit par le compilateur
0C 01 00        VSET_ADC  MESURE <- A0
10 01 02 00     CMP_VV    MESURE > SEUIL
07 18 00        JZ        -> 0x0018 (SINON)
01 0D 01        SET       D13 = 1
08 1B 00        JUMP      -> 0x001B (FINSI)
01 0D 00        SET       D13 = 0
12 02 02 01 00  VADD_VI   N <- N + 1
03 64 00        DELAY_MS  100`
    },
    caseStudy: {
      context: 'Projet personnel commencé en novembre 2025. L’objectif est de rendre la programmation de cartes plus directe : écrire quelques lignes en français, puis les exécuter sur la carte sans recompiler ni reflasher le firmware à chaque modification.',
      objective: 'Construire toute la chaîne d’un petit langage embarqué : une syntaxe lisible, un compilateur vers un bytecode compact, un protocole de transfert fiable et une machine virtuelle capable de piloter les entrées, sorties et capteurs de la carte.',
      role: 'Projet réalisé seul : conception du langage, écriture du compilateur et de l’IDE en Python, développement du firmware et de la machine virtuelle en C, définition du protocole série.',
      contributions: [
        {
          title: 'Langage en français',
          detail: 'Déclarations de broches et de variables (PE, PS, PA, PV), structures SI / SINON / FINSI, TANTQ / FTANQ et REPETE / FINREPETE, actions ALLUMER, ETEINDRE, PWM, LIRE, ATTEND_MS, MESURE_US, ainsi que des commandes I²C, ADS1115, VL53 et de sauvegarde en EEPROM. Variables entières sur 16 bits avec +, −, × et ÷.'
        },
        {
          title: 'Compilateur vers bytecode',
          detail: 'Analyse lexicale, analyse syntaxique vers un arbre (AST), puis génération de bytecode avec calcul des adresses de saut pour les conditions et les boucles.'
        },
        {
          title: 'Machine virtuelle sur ATmega328P',
          detail: 'Interpréteur en C, compilé avec avr-gcc : programme de 256 octets maximum, 64 variables 16 bits, 31 instructions (GPIO, PWM, ADC, ultrason, calcul, comparaisons, sauts, I²C, EEPROM). Une instruction peut aussi être exécutée directement depuis le PC, sans téléverser de programme.'
        },
        {
          title: 'Pilotes de périphériques',
          detail: 'Modules C dédiés pour l’UART, le GPIO, la PWM, l’ADC, la mesure ultrason, le bus I²C, le convertisseur ADS1115, le capteur de distance VL53L0X et l’EEPROM, qui conserve le programme et les variables.'
        },
        {
          title: 'Protocole série',
          detail: 'Trames commençant par AA 55, avec type, longueur et contrôle CRC8. Le programme est envoyé par blocs de 32 octets numérotés et acquittés, avec reprise en cas d’absence de réponse. Une authentification par défi-réponse protège le téléversement (version de démonstration).'
        },
        {
          title: 'IDE de bureau',
          detail: 'Interface Tkinter avec numéros de ligne, coloration des mots-clés, mise en forme automatique des blocs, choix du port série, compilation, téléversement et moniteur série.'
        },
        {
          title: 'Première version en C et STM32',
          detail: 'Une première version du lexer et du parser écrite en C, avec une correspondance entre broches logiques (PD, PAE, PWM…) et broches physiques d’un STM32F103, ainsi qu’un shell série pour Arduino Uno.'
        }
      ],
      flow: [
        { label: 'Code RSLang', detail: 'Écrit en français dans l’IDE' },
        { label: 'Lexer + parser', detail: 'Arbre syntaxique' },
        { label: 'Bytecode', detail: 'Instructions et sauts calculés' },
        { label: 'Trames série', detail: 'AA 55 · CRC8 · blocs acquittés' },
        { label: 'VM ATmega328P', detail: 'Exécution et pilotage des périphériques' },
        { label: 'Retour PC', detail: 'Messages et valeurs affichés' }
      ],
      technicalChoices: [
        { label: 'Interface PC', value: 'Python · Tkinter · pyserial', detail: 'Éditeur, compilateur et téléversement' },
        { label: 'Firmware', value: 'C · avr-gcc · ATmega328P', detail: 'Environ 10,4 Ko de mémoire programme sur 32 Ko et 1,3 Ko de RAM sur 2 Ko' },
        { label: 'Machine virtuelle', value: '31 instructions', detail: 'Programme de 256 octets maximum, 64 variables 16 bits' },
        { label: 'Liaison série', value: '115 200 bauds', detail: 'Trames AA 55 avec CRC8, blocs de 32 octets acquittés' },
        { label: 'Capteurs', value: 'ADC · ultrason · ADS1115 · VL53L0X', detail: 'Lecture directe ou via le bus I²C' },
        { label: 'Stockage', value: 'EEPROM', detail: 'Sauvegarde du programme et des variables' }
      ],
      evidence: [
        {
          image: '/images/rslang-ide-cover.webp',
          alt: 'Capture réelle de l’interface RobSEN IDE',
          caption: 'RobSEN IDE — capture réelle de l’interface à partir des sources récupérées',
          wide: true
        }
      ],
      result: 'Les sources ont été recompilées à partir de l’historique de développement : le firmware compile sans erreur avec avr-gcc, et le compilateur produit un bytecode cohérent avec la machine virtuelle (mêmes 31 instructions, sauts vérifiés). Le programme de démonstration ci-dessus se compile en 90 octets dans l’IDE. Les essais sur carte restent à documenter par des photos et des mesures.',
      learnings: [
        'Concevoir un langage complet : syntaxe, analyse, arbre syntaxique et génération de code.',
        'Écrire une machine virtuelle compacte pour un microcontrôleur aux ressources limitées.',
        'Fiabiliser une liaison série avec des trames, un CRC et des accusés de réception.',
        'Développer des pilotes C pour plusieurs périphériques et bus (UART, I²C, ADC, PWM, EEPROM).',
        'Faire évoluer un outil de bout en bout, de l’interface PC jusqu’au firmware.'
      ],
      note: 'Projet en cours. Limites actuelles : REPETE est déroulé à la compilation, ce qui consomme de la place dans les 256 octets de programme, et l’authentification est une version de démonstration. La capture de l’IDE a été réalisée à partir des sources récupérées.'
    }
  },
  {
    id: 'tir-laser-sae-but1',
    title: 'Système de tir laser — SAE BUT1',
    category: 'Électronique & conception de cartes',
    tagline: 'Deux cartes d’un système de tir : déclenchement et affichage du score',
    description: "Projet de SAE en BUT1 autour de trois cartes électroniques. J’ai réalisé la carte pistolet, qui gère l’émission du signal laser, et la carte affichage, qui comptabilise les points et affiche le score.",
    fullDescription: "Le système repose sur trois cartes : un pistolet qui émet le signal lumineux, une cible qui détecte les tirs et une carte d’affichage du score. Ma partie couvre la carte pistolet et la carte affichage.",
    image: '/images/project-tir-laser.svg',
    imageFit: 'contain',
    imageCaption: 'Schéma illustratif du système et des deux cartes réalisées',
    technologies: ['Électronique', 'Conception de cartes', 'Temporisation', 'Alimentation', 'Affichage'],
    features: [
      'Gestion de l’émission du signal laser à l’appui sur la gâchette',
      'Alimentation des composants de la carte pistolet',
      'Temporisation du signal lumineux destiné à la carte cible',
      'Protection contre l’inversion de polarité',
      'Comptage des points et affichage du score du joueur'
    ],
    architecture: [
      'Carte pistolet : déclenchement, temporisation et émission du signal',
      'Carte cible : détection des tirs et transmission des informations',
      'Carte affichage : traitement des tirs, comptage et affichage du score'
    ],
    status: 'Terminé',
    date: '2025–2026',
    caseStudy: {
      context: "Projet réalisé dans le cadre d’une SAE de première année de BUT GEII à l’IUT du Havre. Le système complet comprend trois cartes électroniques qui communiquent entre elles.",
      objective: "Concevoir un système de tir où l’appui sur la gâchette émet un signal lumineux vers une cible, puis où les tirs détectés sont comptabilisés et affichés sous forme de score.",
      role: "J’ai réalisé la carte pistolet et la carte affichage.",
      contributions: [
        {
          title: 'Carte pistolet — déclenchement',
          detail: "Gestion de l’émission du signal laser lors de l’actionnement de la gâchette."
        },
        {
          title: 'Carte pistolet — alimentation et protection',
          detail: "Alimentation des composants de la carte et protection contre l’inversion de polarité."
        },
        {
          title: 'Carte pistolet — temporisation',
          detail: "Temporisation du signal lumineux destiné à la carte cible."
        },
        {
          title: 'Carte affichage',
          detail: "Réception des informations transmises par la carte cible, traitement des tirs détectés, comptage des points et affichage du score du joueur."
        }
      ],
      flow: [
        { label: 'Gâchette', detail: 'Appui du joueur' },
        { label: 'Pistolet', detail: 'Émission temporisée du signal' },
        { label: 'Cible', detail: 'Détection du tir' },
        { label: 'Affichage', detail: 'Comptage et score' }
      ],
      result: "Les cartes ont été validées par des essais fonctionnels dans le cadre de la SAE.",
      learnings: [
        'Découper un système en cartes ayant chacune un rôle précis.',
        'Prévoir l’alimentation et la protection d’une carte dès sa conception.',
        'Tenir compte des informations échangées entre plusieurs cartes.'
      ],
      note: "L’image de couverture est un schéma illustratif du système, pas une photo des cartes."
    }
  }
];
