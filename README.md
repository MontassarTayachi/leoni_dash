# Dash — Tableau de bord LEONI

Description
- "Dash" est une application front-end de tableau de bord construite avec React et Vite. Elle fournit des vues KPI, des tableaux de mouvements, des graphiques de tendances mensuelles et des sections de filtrage et de statut. Le projet contient une authentification basique et des pages pour admin et utilisateur.

Fonctionnalités principales
- Vues KPI et cartes récapitulatives
- Graphiques de tendance mensuelle
- Tableau des mouvements (MovementsTable)
- Filtres et sections de breakdown
- Authentification (Login / Register) et pages protégées

Tech stack
- Front-end: React (JSX) + Vite
- Outils: npm/yarn, CSS pour le style

Structure du projet (fichiers clés)
- [src/main.jsx](src/main.jsx) — point d'entrée
- [src/App.jsx](src/App.jsx) — composant racine
- [src/components/](src/components/) — composants UI (KpiCard, MovementsTable, Header...)
- [src/pages/](src/pages/) — pages (LoginPage, RegisterPage, AdminDashboardPage, UserHomePage)
- [src/lib/api.js](src/lib/api.js) — helpers pour appels API
- [public/data/](public/data/) — données statiques de démonstration
- [vite.config.js](vite.config.js) — configuration Vite

Installation et exécution
1. Assurez-vous d'avoir Node.js (>=16 recommandé) et npm ou yarn installés.
2. Depuis la racine du projet, installez les dépendances:

```bash
npm install
```

Vous pouvez utiliser `yarn` si vous préférez:

```bash
yarn install
```

3. Lancez le serveur de développement:

```bash
npm run dev
```

Ou avec yarn:

```bash
yarn dev
```

4. Construire pour la production:

```bash
npm run build
```

Ou avec yarn:

```bash
yarn build
```

Remarques sur la configuration
- Si l'application communique avec une API externe, vérifiez/éditez les endpoints dans [src/lib/api.js](src/lib/api.js).
- Ajoutez les variables d'environnement dans un fichier `.env` si nécessaire (par exemple `VITE_API_BASE_URL`).

Données et tests locaux
- Des fichiers de données d'exemple sont placés dans [public/data/](public/data/). Utilisez-les pour le développement local ou remplacez-les par des endpoints réels.

Contribuer
- Forkez le dépôt, créez une branche feature, puis ouvrez une Pull Request.

Licence
- Ajoutez ici la licence souhaitée (par exemple MIT).

Contact
- Pour des questions, ouvrir une issue ou contacter l'auteur du dépôt.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
