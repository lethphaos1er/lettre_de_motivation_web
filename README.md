# Portfolio — Cédric Catoul

Portfolio personnel présentant mon parcours professionnel,
mes compétences techniques et mes réalisations en développement web.

Développeur web junior orienté PHP, Laravel et Vue.js,
je suis issu d'une reconversion professionnelle après plusieurs
années d'expérience dans le commerce et le management.

## Objectifs du projet

- Présenter mon parcours professionnel et mes compétences.
- Mettre en valeur mes réalisations en développement web.
- Proposer une interface responsive, accessible et interactive.
- Appliquer les bonnes pratiques de développement frontend.
- Maintenir une architecture simple, modulaire et évolutive.

## Technologies utilisées

| Technologie | Utilisation |
| --- | --- |
| Vue.js 3 | Composants et réactivité |
| Vue Router 4 | Navigation |
| Vite 7 | Environnement de développement et compilation |
| JavaScript | Interactions et logique applicative |
| HTML5 | Structure sémantique |
| CSS3 | Mise en page, thèmes et animations |
| SVG | Illustrations et contours animés |
| Formspree | Gestion du formulaire de contact |
| Git | Gestion des versions |

## Fonctionnalités

### Interface et navigation

- Conception responsive et mobile-first.
- Navigation entre les pages et les sections.
- Menu mobile adapté aux écrans tactiles.
- Architecture basée sur des composants Vue réutilisables.

### Gestion des thèmes

- Thèmes clair et sombre.
- Lampe interactive permettant de changer de thème.
- Simulation d'un faisceau lumineux.
- Détection des préférences système.
- Persistance du choix utilisateur avec LocalStorage.

### Animations personnalisées

- Contours typographiques SVG cyan et magenta.
- Bordures animées des cartes de projets.
- Circulation uniforme des segments le long des contours.
- Adaptation des bordures aux dimensions réelles des cartes
  grâce à ResizeObserver.
- Animation d'un personnage interactif permettant de contrôler
  les mouvements de l'interface.
- Indicateurs décoratifs inspirés des LED RGB.

### Accessibilité

- Structure HTML sémantique.
- Navigation au clavier.
- Indicateurs de focus.
- Libellés accessibles pour les éléments interactifs.
- Prise en compte de prefers-reduced-motion.
- Activation et désactivation manuelles des animations.
- Persistance des préférences utilisateur.

### Formulaire de contact

- Validation des champs côté client.
- Envoi des messages via Formspree.
- Protection anti-spam complémentaire côté client.
- Gestion des états d'envoi, de réussite et d'erreur.

## Architecture du projet

```text
/
├── public/
│   ├── favicon.svg
│   └── _redirects
├── src/
│   ├── components/
│   │   ├── header/
│   │   │   ├── MotionStickman.vue
│   │   │   └── ThemeLamp.vue
│   │   ├── main/
│   │   │   ├── Competences.vue
│   │   │   ├── Contact.vue
│   │   │   ├── Intro.vue
│   │   │   ├── Lettre.vue
│   │   │   ├── Parcours.vue
│   │   │   └── Projets.vue
│   │   ├── AnimatedTitle.vue
│   │   ├── AppFooter.vue
│   │   ├── AppHeader.vue
│   │   └── AppMain.vue
│   ├── router/
│   │   └── index.js
│   ├── scripts/
│   │   ├── Menu.js
│   │   ├── Motion.js
│   │   ├── Projects.js
│   │   └── Theme.js
│   ├── styles/
│   │   ├── animations.css
│   │   ├── base.css
│   │   ├── contact.css
│   │   ├── footer.css
│   │   ├── header.css
│   │   ├── layout.css
│   │   ├── letter.css
│   │   ├── projects.css
│   │   ├── root.css
│   │   └── sections.css
│   ├── App.vue
│   ├── main.js
│   └── style.css
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## Organisation des styles

Les feuilles de style sont réparties selon leur responsabilité.

Le fichier `src/styles/root.css` centralise notamment :

- Les palettes de couleurs.
- Les variables des thèmes.
- Les espacements et dimensions.
- Les bordures.
- Les paramètres des animations.
- Les couleurs des éléments décoratifs.

Le fichier `src/style.css` constitue le point d'entrée
des feuilles de style globales.

Cette organisation facilite la maintenance et limite
la duplication des déclarations CSS.

## Installation

### Prérequis

- Node.js 22.12 ou supérieur dans une version compatible avec Vite 7.
- npm.
- Git.

### Installation des dépendances

Depuis la racine du projet :

```bash
npm ci
```

### Lancement en développement

```bash
npm run dev
```

Ouvrir ensuite l'adresse locale affichée dans le terminal.

### Compilation pour la production

```bash
npm run build
```

Les fichiers compilés sont générés dans le dossier `dist/`.

### Prévisualisation du build

```bash
npm run preview
```

Cette commande permet de vérifier localement la version compilée.

## Configuration du formulaire de contact

Le formulaire utilise le service Formspree.

L'adresse du service est configurée dans :

`src/components/main/Contact.vue`

Le filtrage anti-spam côté client complète les mécanismes
de protection proposés par le service de traitement des messages.

Aucune clé privée ne doit être intégrée au code frontend.

## Déploiement

Le projet est compilé sous la forme d'une application statique.

Le contenu du dossier `dist/` peut être hébergé sur un serveur
web compatible avec les applications SPA.

Le serveur doit rediriger les routes applicatives vers
`index.html` afin de permettre leur gestion par Vue Router.

## Principes de développement

- Séparation des responsabilités.
- Réutilisation des composants.
- Centralisation des paramètres graphiques.
- Approche mobile-first.
- Accessibilité intégrée à la conception.
- Limitation des dépendances externes.
- Maintenance et amélioration continue.

## Auteur

**Cédric Catoul**

Développeur web junior — PHP / Laravel / Vue.js

Liège, Belgique

## Droits d'utilisation

Portfolio personnel et code source réalisés par Cédric Catoul.

Tous droits réservés, sauf indication contraire.