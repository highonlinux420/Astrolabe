# Questions de cours Angular — L'Astrolabe

Ce document recense chaque concept Angular abordé en cours et utilisé dans le projet **L'Astrolabe**, avec une explication synthétique, le fichier exact du projet et un extrait de code.

---

## 1. Composants et Templates

Un composant Angular associe une classe TypeScript décorée par `@Component` à un template HTML et des styles CSS. Dans cette application en architecture *standalone*, chaque composant déclare directement ses dépendances dans le tableau `imports`. Les données de la classe sont affichées dans la vue grâce au *data binding*.

- **Fichier** : `src/app/shared/components/navbar.component.ts`

```ts
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, IfRoleDirective],
  template: `...`
})
export class NavbarComponent {
  readonly fr = FR;
}
```

**Mes réponses :**
> _(À compléter lors de la soutenance)_

---

## 2. Data Binding et Composants imbriqués (`@Input` / `@Output`)

Le *data binding* synchronise le composant et son template (interpolation `{{ }}`, *property binding* `[prop]`, *event binding* `(event)` et *two-way binding* `[(ngModel)]`). Pour imbriquer des composants, le parent transmet des données au fils via `@Input()` et le fils notifie le parent via `@Output()` et `EventEmitter`. Le projet illustre 3 niveaux d'imbrication (`RecipeListComponent` > `RecipeCardComponent` > `RatingStarsComponent`).

- **Fichier** : `src/app/features/recipes/recipe-card/recipe-card.component.ts`

```ts
@Input({ required: true }) recipe!: Recipe;
@Input() averageRating = 0;
@Output() toggleFavorite = new EventEmitter<Recipe>();
```

**Mes réponses :**
> _(À compléter lors de la soutenance)_

---

## 3. Directives (structurelles et d'attribut)

Les directives modifient le comportement ou l'apparence du DOM. Les directives d'attribut (`ngClass`, `ngStyle`, `appHighlight`, `appRatingColor`, `appAutofocus`) agissent sur un élément existant via `ElementRef` et `Renderer2`. Les directives structurelles (`@if`, `@for`, `*appIfRole`) ajoutent ou retirent des éléments du DOM grâce à `TemplateRef` et `ViewContainerRef`.

- **Fichier** : `src/app/shared/directives/if-role.directive.ts`

```ts
@Directive({ selector: '[appIfRole]', standalone: true })
export class IfRoleDirective {
  constructor(
    private templateRef: TemplateRef<unknown>,
    private viewContainer: ViewContainerRef,
    private authService: AuthService
  ) {}
}
```

**Mes réponses :**
> _(À compléter lors de la soutenance)_

---

## 4. Pipes (intégrés et personnalisés)

Un pipe transforme une valeur directement dans le template avant son affichage sans modifier la donnée source. Le projet utilise des pipes intégrés (`date`, `uppercase`, `titlecase`, `number`, `async`, `json`) configurés en français (`LOCALE_ID = 'fr-FR'`). Il implémente aussi quatre pipes personnalisés (`ratio`, `unitConvert`, `truncate`, `filterRecipes`) via `PipeTransform`.

- **Fichier** : `src/app/shared/pipes/ratio.pipe.ts`

```ts
@Pipe({ name: 'ratio', standalone: true })
export class RatioPipe implements PipeTransform {
  constructor(private ratioService: RatioService) {}
  transform(baseAmount: number | null | undefined, liquidAmount: number | null | undefined): string {
    return !baseAmount || !liquidAmount ? '—' : this.ratioService.formatRatio(baseAmount, liquidAmount);
  }
}
```

**Mes réponses :**
> _(À compléter lors de la soutenance)_

---

## 5. Services et Injection de Dépendances (DI)

Les services encapsulent la logique métier, les calculs et les appels API afin de garder les composants légers. Décorés avec `@Injectable({ providedIn: 'root' })`, ils sont instanciés en singleton par l'injecteur racine et partagés dans toute l'application. Un service peut lui-même injecter d'autres services (par exemple `RecipeService` injecte `HttpClient` et `ToastService`).

- **Fichier** : `src/app/core/services/favorites.service.ts`

```ts
@Injectable({ providedIn: 'root' })
export class FavoritesService {
  constructor(
    private recipeService: RecipeService,
    private toastService: ToastService
  ) {}
}
```

**Mes réponses :**
> _(À compléter lors de la soutenance)_

---

## 6. Formulaires (Reactive Forms et Template-driven)

Angular propose deux approches complémentaires : les *Template-driven forms* (`[(ngModel)]`, `FormsModule`) adaptés aux formulaires simples comme la barre de filtres ou la connexion, et les *Reactive Forms* (`FormBuilder`, `FormGroup`, `FormArray`) adaptés aux formulaires complexes. Le formulaire de recette utilise un `FormArray` dynamique pour les ingrédients ainsi que des validateurs personnalisés (`noAlcohol`, `positiveQuantity`, `ratioRange`) et asynchrone (`uniqueRecipeNameValidator`).

- **Fichier** : `src/app/features/recipes/recipe-form/recipe-form.component.ts`

```ts
ingredients: this.fb.array([this.createIngredientGroup()]),
```

**Mes réponses :**
> _(À compléter lors de la soutenance)_

---

## 7. Routage, Lazy Loading et Guards

Le routeur Angular (`provideRouter`) associe chaque URL à un composant chargé paresseusement via `loadComponent` afin d'alléger le bundle initial. Les routes dynamiques utilisent des paramètres (`recipes/:id`) lus via `ActivatedRoute`. La sécurité et l'expérience utilisateur sont assurées par `adminGuard` (`CanActivateFn`) et `unsavedChangesGuard` (`CanDeactivateFn`).

- **Fichier** : `src/app/app.routes.ts`

```ts
{
  path: 'recipes/new',
  canActivate: [adminGuard],
  canDeactivate: [unsavedChangesGuard],
  loadComponent: () =>
    import('./features/recipes/recipe-form/recipe-form.component').then((m) => m.RecipeFormComponent),
}
```

**Mes réponses :**
> _(À compléter lors de la soutenance)_

---

## 8. HTTP, Observables RxJS et Intercepteur

Les échanges avec `json-server` passent par `HttpClient`, qui retourne des `Observable` typés manipulés avec les opérateurs RxJS (`tap`, `map`, `catchError`). Un intercepteur fonctionnel (`HttpInterceptorFn`) centralise l'indicateur de chargement global et l'affichage des erreurs réseau sous forme de toast en français. L'état partagé combine `BehaviorSubject` (consommé via le pipe `async`) et `signal()`.

- **Fichier** : `src/app/core/interceptors/http-error.interceptor.ts`

```ts
export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const loadingService = inject(LoadingService);
  const toastService = inject(ToastService);
  loadingService.start();
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => { /* toast FR */ return throwError(() => error); }),
    finalize(() => loadingService.stop())
  );
};
```

**Mes réponses :**
> _(À compléter lors de la soutenance)_

---

## 9. Hooks de cycle de vie (`ngOnInit`, `ngOnChanges`, `ngAfterViewInit`, `ngOnDestroy`)

Les *lifecycle hooks* permettent d'exécuter du code à des moments précis de la vie d'un composant ou d'une directive. `ngOnInit` sert à initialiser les données et charger les requêtes, `ngOnChanges` réagit aux changements d'`@Input`, `ngAfterViewInit` intervient après le rendu du DOM (utilisé dans `AutofocusDirective`), et `ngOnDestroy` libère les abonnements (`unsubscribe()`) pour éviter les fuites mémoire.

- **Fichier** : `src/app/features/recipes/recipe-detail/recipe-detail.component.ts`

```ts
ngOnInit(): void {
  this.routeSub = this.route.params.subscribe((params) => { ... });
}
ngOnDestroy(): void {
  this.routeSub?.unsubscribe();
}
```

**Mes réponses :**
> _(À compléter lors de la soutenance)_
