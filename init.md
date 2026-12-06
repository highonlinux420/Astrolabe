You are scaffolding an Angular university project named "L'Astrolabe": a lab for coffee and non-alcoholic mocktail recipes where ratios matter.

## LANGUAGE RULES (strict)
- ALL communication with me (plans, summaries, questions, progress updates, error explanations, final report) MUST be in English, always.
- The APPLICATION is entirely in FRENCH: every UI label, button, title, placeholder, tooltip, toast message, form validation message, empty/error state, 404 page, seed data (recipe names, descriptions, methods, tags, tasting notes, taster names), and the content of README.md and docs/COURSE_QUESTIONS.md.
- Code identifiers (variables, classes, files, folders, interfaces, routes' internal names) stay in English. Only user-facing strings are French.
- Set `<html lang="fr">`, use `registerLocaleData(localeFr)` with LOCALE_ID 'fr-FR' so the date, number and currency pipes render in French (decimal comma, dd/MM/yyyy).
- Centralize every French UI string in a single constants file (src/app/core/i18n/fr.ts) rather than scattering literals, unless the course teaches Angular i18n (in which case follow the course).

## STEP 0: READ THE COURSE FIRST (mandatory)
Before writing any code, read every PDF in the current directory (course files). Extract:
- The Angular version, and the syntax style the course uses (NgModules vs standalone components, *ngIf/*ngFor vs @if/@for, constructor injection vs inject()).
- The conventions for services, forms, routing, pipes, directives and HttpClient shown in the course.
  Follow the course's style wherever it differs from your defaults. Give me a 10-line summary of what you found (in English), then continue without waiting.

## PROJECT CONCEPT
L'Astrolabe is a lab where users create coffee and mocktail recipes made of ingredients with quantities, scale them to a target yield, convert units, rate them and keep tasting notes. The name evokes precision and measurement: the visual identity should feel like a scientific instrument (subtle brass/compass/astrolabe motif in the logo, e.g. an inline SVG).
Coffee examples: V60 at 1:16 (coffee:water), Espresso at 1:2, Cold Brew at 1:8.
Mocktail examples: Virgin Mojito (mint, lime, sugar, sparkling water), Citronnade au gingembre, Shirley Temple, Piña colada sans alcool.
STRICTLY NON-ALCOHOLIC: no alcohol ingredient anywhere (rum, vodka, gin, wine, beer, liqueur, etc.).

## TECH STACK
- Angular (version from the course PDFs), TypeScript strict mode
- Tailwind CSS for all styling (no other UI library)
- json-server for the fake REST API (db.json at the project root, `npm run api` script, port 3000)
- Angular HttpClient, Reactive Forms and Template-driven Forms
- Jasmine/Karma for basic tests
- Project name for the CLI: `l-astrolabe` (ng new l-astrolabe). App title displayed: "L'Astrolabe", subtitle "Le labo des cafés et mocktails".

## GRADING RUBRIC (the structure must visibly satisfy each line)
1. Tested features (3 pts): working CRUD + a few specs for services, pipes and one component.
2. Code clarity (2 pts): strict typing, interfaces in /models, small components, short comments only where useful, consistent naming.
3. Design (3 pts): Tailwind, a coherent palette (warm coffee browns and cream, a brass/gold accent for the astrolabe identity, a fresh green or citrus accent for mocktails), responsive layout, clean UI, French empty/loading/error states.
4. Directives and pipes (3 pts):
  - Built-in used: ngClass, ngStyle, ngIf/ngFor (or the new control flow), date, uppercase, titlecase, number, async, json (debug only).
  - Custom pipes: `ratio` (e.g. 18g, 288g -> "1:16"), `unitConvert` (ml <-> oz, g <-> oz), `truncate`, `filterRecipes` (search by name/type/tag).
  - Custom directives: `appHighlight` (hover highlight), `appRatingColor` (color by score), `appAutofocus`, and one structural directive (e.g. `appIfRole` or `appLoading`).
5. Angular components (4 pts, minimum 4): see structure below.
6. Nested components (4 pts): at least 3 levels of nesting using @Input/@Output.
7. Shared services (5 pts): see services below, injected in several components.
8. Forms + validation (5 pts): see forms below.
9. Routing (3 pts): see routing below.
10. HTTP services (3 pts): json-server + HttpClient for every CRUD operation, with an error-handling interceptor.
11. Course questions and code (5 pts): generate /docs/COURSE_QUESTIONS.md, written in French, with a section per Angular concept used (components, data binding, directives, pipes, services/DI, forms, routing, HTTP, lifecycle hooks), each with: a 3-line explanation, the exact file where it is used in the project, and a short code snippet. Leave a "Mes réponses" placeholder under each.

## DOMAIN MODEL (/src/app/models)
- Recipe { id, name, type: 'coffee' | 'mocktail', method, description, imageUrl, yieldAmount, yieldUnit, difficulty (1-5), prepTimeMin, tags[], ingredients: Ingredient[], createdAt, favorite }
- Ingredient { id, name, quantity, unit: 'g' | 'ml' | 'oz' | 'tsp' | 'dash' | 'piece' }
- Rating { id, recipeId, score (1-5), note, tasterName, date }
  Seed db.json with 8-10 realistic recipes in French (coffee: V60, Espresso, Cold Brew, Latte; mocktails: strictly non-alcoholic) and about 15 ratings with French tasting notes. Display labels for the type values ('coffee' -> "Café", 'mocktail' -> "Mocktail") and units go through the French strings file.

## FOLDER STRUCTURE
src/app/
core/ (services, interceptors, guards, i18n)
shared/ (reusable components, pipes, directives)
features/
recipes/ (list, detail, form, ratio-calculator)
ratings/
dashboard/
auth/ (fake login)
models/
Use lazy-loaded feature routes if the course covers them.

## COMPONENTS (at least 10, nested)
- NavbarComponent (with the L'Astrolabe logo), FooterComponent, ToastComponent
- RecipeListComponent > RecipeCardComponent > RatingStarsComponent (nested, 3 levels)
- RecipeFilterBarComponent (@Output emits filters to the list)
- RecipeDetailComponent > IngredientListComponent > IngredientItemComponent
- RecipeDetailComponent > RatioCalculatorComponent (scales ingredients to a target yield)
- RecipeFormComponent > IngredientFormRowComponent (FormArray row)
- RatingListComponent + RatingFormComponent (inside detail)
- DashboardComponent (stats: average rating per type, top 3 recipes, recipe count)
- LoginComponent, NotFoundComponent

## SERVICES (shared across components)
- RecipeService: HttpClient CRUD, plus a signal or BehaviorSubject store shared by list, detail and dashboard
- RatingService: CRUD, average rating per recipe
- RatioService: pure calculation logic (ratio parsing, scaling, unit conversion), used by the calculator, the pipes and the form
- ToastService: notifications triggered from any component
- AuthService: fake login with roles (admin can edit/delete, visitor is read-only)
- FavoritesService: toggle favorites, shared by the card, the detail page and the navbar badge
  Use dependency injection properly (providedIn: 'root') and include at least one service injected into another service.

## FORMS + VALIDATION (all error messages in French)
- Reactive form (recipe create/edit): FormBuilder, nested FormGroup, FormArray for ingredients (add/remove rows), required, minLength, min/max validators, visible French error messages, disabled submit when invalid.
- Custom validators: `forbiddenWords`, `positiveQuantity`, `noAlcohol` (rejects ingredient names such as rhum, vodka, gin, whisky, tequila, vin, bière, champagne, liqueur, with a French message like "L'Astrolabe ne propose que des recettes sans alcool"), `ratioRange` (cross-field: total water/coffee ratio must be within a sane range for coffee), plus one async validator (unique recipe name via json-server).
- Template-driven form: the search/filter bar, and the login form with ngModel and template reference variables.
- Rating form: reactive, with a star-select control.

## ROUTING
/ (redirect to /recipes), /recipes, /recipes/new, /recipes/:id, /recipes/:id/edit, /dashboard, /login, ** (404).
Use French navbar labels (Recettes, Tableau de bord, Connexion) while keeping the URL paths in English as above.
Include: route params, a canActivate guard (admin only for new/edit), a canDeactivate guard on the form (unsaved changes warning in French), lazy loading, a routerLinkActive navbar.

## HTTP
- db.json + json-server, `npm run api`, and a proxy config if useful.
- An HttpInterceptor for error handling (French toast on failure) and a loading indicator.
- Typed responses, observables with proper subscribe/unsubscribe or the async pipe, and a catchError strategy.

## OUTPUT REQUIREMENTS
1. Generate the whole project (ng new, Tailwind setup, all files above), runnable with `npm install && npm run api & ng serve`.
2. Every file must be complete, not a stub. No TODO placeholders in core features.
3. A README.md in French with setup, the architecture diagram (text), and a rubric-to-files mapping table.
4. /docs/COURSE_QUESTIONS.md as described above.
5. Finish with: `ng build` passing without errors and `ng test` running.
6. Final self-check (report it to me in English): grep the whole project to confirm no alcohol ingredient exists in db.json or the code, and no English user-facing string remains in templates or the strings file.

Work in this order: (a) read PDFs, (b) plan and show the file tree, (c) scaffold and config, (d) models, services, db.json, (e) shared pipes/directives, (f) components and routing, (g) forms, (h) tests and docs. Make reasonable assumptions instead of asking me questions, and state those assumptions to me in English.
