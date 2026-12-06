# L'Astrolabe — Le labo des cafés et mocktails

Application Angular 22 dédiée à la création, au calibrage de ratios et à la dégustation de recettes de **café de spécialité** et de **mocktails strictement sans alcool**.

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

## Correspondance avec la grille d'évaluation

| Critère | Implémentation | Fichiers clés |
| --- | --- | --- |
| **1. Fonctionnalités testées** | CRUD complet + tests unitaires services, pipes et composant | `src/app/core/services/*.spec.ts`, `src/app/shared/pipes/pipes.spec.ts`, `src/app/features/recipes/recipe-card/recipe-card.component.spec.ts` |
| **2. Clarté du code** | TypeScript `strict: true`, interfaces dédiées, petits composants | `tsconfig.json`, `src/app/models/*.ts` |
| **3. Design** | Tailwind CSS, palette café/crème/laiton/menthe, états vide/chargement | `src/styles.css`, `src/app/shared/components/navbar.component.ts` |
| **4. Directives & Pipes** | Built-in (`ngClass`, `ngStyle`, `@if/@for`, `date`, `uppercase`, `titlecase`, `number`, `async`, `json`) + 4 pipes + 4 directives | `src/app/shared/pipes/*.ts`, `src/app/shared/directives/*.ts` |
| **5. Composants Angular** | Plus de 15 composants standalone spécialisés | `src/app/shared/components/*`, `src/app/features/**/*` |
| **6. Composants imbriqués** | 3 niveaux avec `@Input`/`@Output` (`RecipeList > RecipeCard > RatingStars` et `RecipeDetail > IngredientList > IngredientItem`) | `src/app/features/recipes/*` |
| **7. Services partagés** | 7 services `providedIn: 'root'` avec injection inter-services | `src/app/core/services/*.ts` |
| **8. Formulaires & validation** | Reactive Form + `FormArray` + 4 validateurs custom + validateur async + Template-driven | `src/app/features/recipes/recipe-form/*`, `src/app/features/recipes/validators/*`, `src/app/features/auth/login/*` |
| **9. Routage** | Lazy loading, paramètres `:id`, `canActivate`, `canDeactivate`, `routerLinkActive`, `**` | `src/app/app.routes.ts`, `src/app/core/guards/*.ts` |
| **10. Services HTTP** | `json-server` (`db.json`), `HttpClient`, `catchError`, intercepteur | `db.json`, `proxy.conf.json`, `src/app/core/interceptors/http-error.interceptor.ts` |
| **11. Questions de cours** | Fiche de révision complète avec extraits du projet | `docs/COURSE_QUESTIONS.md` |
