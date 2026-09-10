# Portfolio — Ismaila TRAORE

Portfolio personnel développé avec React, TypeScript, Vite, Tailwind CSS et Motion.

## Lancer le projet

```bash
npm install
npm run dev
```

Le serveur de développement écoute sur `http://localhost:3000`.

## Vérifications avant publication

- Vérifier les URL LinkedIn et GitHub dans `src/data/journey.ts`.
- Remplacer l’aperçu web du CV par le PDF final si un téléchargement public est souhaité.
- Ajouter l’URL canonique, `og:url` et une image Open Graph après choix du domaine.
- Compléter les mentions légales avec les informations de l’hébergeur choisi.
- Vérifier le fonctionnement réel du formulaire de contact après déploiement.
- N’ajouter une compétence, une métrique ou une fonctionnalité que si elle peut être justifiée par un projet, un TP ou une expérience réelle.

## Confidentialité

Le bulletin académique complet n’est pas publié. Le portfolio affiche uniquement une synthèse des résultats validés.

## Formulaire de contact

Le formulaire utilise FormSubmit en AJAX et transmet les messages à l’adresse définie dans `src/data/journey.ts`.
Le sujet des e-mails est préfixé par `ISMAILA TRAORE • PORTFOLIO` et l’e-mail reçu utilise le modèle `box` de FormSubmit. Le champ `_replyto` est renseigné avec l’adresse du visiteur afin de pouvoir répondre directement depuis la boîte mail.

FormSubmit nécessite une activation lors de la toute première utilisation d’une adresse. L’adresse utilisée par ce projet a déjà reçu des soumissions FormSubmit. En cas de changement d’adresse de destination, une nouvelle activation sera nécessaire.

## Animations

Les animations restent volontairement sobres : progression de lecture dans la navigation, déplacement lent de la grille du Hero, flux sur les pistes électroniques, légers mouvements des labels techniques, scan subtil des vignettes projets au survol et animation de la ligne du parcours. Elles respectent `prefers-reduced-motion`.
