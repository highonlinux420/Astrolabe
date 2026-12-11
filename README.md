# L'Astrolabe — Le labo des cafés et mocktails

Application Angular 22 dédiée à la création, au calibrage de ratios et à la dégustation de recettes de **café de spécialité** et de **mocktails**.

## Installation et lancement

```bash
pnpm install
```

Démarrer le serveur API REST (`json-server` sur le port `3000`) dans un premier terminal :

```bash
pnpm run api
```

Démarrer l'application Angular (`http://localhost:4200` avec proxy `/api` vers `http://localhost:3000`) dans un second terminal :

```bash
pnpm start
```

### Tests et build

```bash
pnpm test
pnpm run build
```

## Architecture du projet

```text
src/app/
├── models/                 # Interfaces TypeScript strictes (Recipe, Ingredient, Rating, User)
├── core/
│   ├── i18n/fr.ts          # Centralisation de tous les libellés français
│   ├── interceptors/       # Intercepteur HTTP (erreurs + indicateur de chargement)
│   ├── guards/             # adminGuard (CanActivate) et unsavedChangesGuard (CanDeactivate)
│   └── services/           # Services partagés (Recipe, Rating, Ratio, Toast, Auth, Favorites, Loading)
├── shared/
│   ├── components/         # NavbarComponent, FooterComponent, ToastComponent, RatingStarsComponent, NotFoundComponent
│   ├── pipes/              # ratio, unitConvert, truncate, filterRecipes
│   └── directives/         # appHighlight, appRatingColor, appAutofocus, appIfRole
└── features/
    ├── recipes/            # Liste, Carte, Barre de filtres, Détail, Ingrédients, Calculateur, Formulaire
    ├── ratings/            # Liste et formulaire de notes de dégustation
    ├── dashboard/          # Tableau de bord analytique (moyennes par type, top 3)
    └── auth/               # Connexion simulée (Admin / Visiteur)
```
