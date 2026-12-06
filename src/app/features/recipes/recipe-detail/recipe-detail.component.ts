import { DatePipe, DecimalPipe, JsonPipe, NgClass } from '@angular/common';
import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { FR } from '../../../core/i18n/fr';
import { FavoritesService } from '../../../core/services/favorites.service';
import { RatingService } from '../../../core/services/rating.service';
import { RatioService } from '../../../core/services/ratio.service';
import { RecipeService } from '../../../core/services/recipe.service';
import { Ingredient, Rating, Recipe } from '../../../models';
import { RatingStarsComponent } from '../../../shared/components/rating-stars.component';
import { IfRoleDirective } from '../../../shared/directives/if-role.directive';
import { RatingColorDirective } from '../../../shared/directives/rating-color.directive';
import { RatioPipe } from '../../../shared/pipes/ratio.pipe';
import { RatingFormComponent } from '../../ratings/rating-form/rating-form.component';
import { RatingListComponent } from '../../ratings/rating-list/rating-list.component';
import { IngredientListComponent } from '../ingredient-list/ingredient-list.component';
import { RatioCalculatorComponent } from '../ratio-calculator/ratio-calculator.component';

@Component({
  selector: 'app-recipe-detail',
  standalone: true,
  imports: [
    RouterLink,
    NgClass,
    DatePipe,
    DecimalPipe,
    JsonPipe,
    RatioPipe,
    RatingColorDirective,
    IfRoleDirective,
    RatingStarsComponent,
    IngredientListComponent,
    RatioCalculatorComponent,
    RatingListComponent,
    RatingFormComponent,
  ],
  template: `
    <section class="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <a
        routerLink="/recipes"
        class="inline-flex items-center gap-1 text-sm font-medium text-[#786254] hover:text-[#2c1e16] transition"
      >
        ← {{ fr.recipes.backToList }}
      </a>

      @if (recipe(); as current) {
        <div class="mt-4 overflow-hidden rounded-3xl border border-[#e5dacb] bg-[#fffdf9] shadow-sm">
          <div class="grid grid-cols-1 md:grid-cols-12">
            <div class="h-64 md:col-span-5 md:h-auto bg-[#f3eadc]">
              <img
                [src]="current.imageUrl"
                [alt]="current.name"
                class="h-full w-full object-cover"
              />
            </div>

            <div class="p-6 md:col-span-7 flex flex-col justify-between">
              <div>
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span
                    class="rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider"
                    [ngClass]="
                      current.type === 'coffee'
                        ? 'bg-[#4a3123] text-[#faf6f0]'
                        : 'bg-[#2f7d5b] text-white'
                    "
                  >
                    {{ current.type === 'coffee' ? fr.types.coffee : fr.types.mocktail }}
                  </span>

                  <div class="flex items-center gap-2">
                    <button
                      type="button"
                      (click)="onToggleFavorite(current)"
                      class="rounded-xl border border-[#e5dacb] px-3 py-1.5 text-xs font-semibold text-[#4a3123] hover:bg-[#f3eadc] transition"
                    >
                      {{ current.favorite ? '♥' : '♡' }} {{ fr.nav.favorites }}
                    </button>

                    <a
                      *appIfRole="'admin'"
                      [routerLink]="['/recipes', current.id, 'edit']"
                      class="rounded-xl border border-[#c29243] px-3 py-1.5 text-xs font-semibold text-[#8a6321] hover:bg-[#c29243] hover:text-white transition"
                    >
                      {{ fr.recipes.edit }}
                    </a>

                    <button
                      *appIfRole="'admin'"
                      type="button"
                      (click)="onDeleteRecipe(current.id)"
                      class="rounded-xl border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 transition"
                    >
                      {{ fr.recipes.delete }}
                    </button>
                  </div>
                </div>

                <h1 class="mt-3 text-2xl font-bold text-[#2c1e16] sm:text-3xl">{{ current.name }}</h1>
                <p class="mt-1 text-sm font-medium text-[#8a6321]">{{ current.method }}</p>
                <p class="mt-3 text-sm leading-relaxed text-[#4a3123]">{{ current.description }}</p>

                <div class="mt-4 flex flex-wrap gap-1.5">
                  @for (tag of current.tags; track tag) {
                    <span class="rounded-md bg-[#f5efe6] px-2.5 py-1 text-xs text-[#6b4d37]">
                      #{{ tag }}
                    </span>
                  }
                </div>
              </div>

              <div class="mt-6 grid grid-cols-2 gap-3 border-t border-[#efe6d8] pt-4 text-xs sm:grid-cols-4">
                <div>
                  <span class="block text-[#786254]">{{ fr.recipes.yieldLabel }}</span>
                  <span class="font-bold text-[#2c1e16]">
                    {{ current.yieldAmount | number: '1.0-0' }} {{ current.yieldUnit }}
                  </span>
                </div>
                <div>
                  <span class="block text-[#786254]">{{ fr.recipes.prepTimeLabel }}</span>
                  <span class="font-bold text-[#2c1e16]">{{ current.prepTimeMin }} {{ fr.recipes.minutes }}</span>
                </div>
                <div>
                  <span class="block text-[#786254]">{{ fr.recipes.difficultyLabel }}</span>
                  <span class="font-bold text-[#2c1e16]">{{ current.difficulty }} / 5</span>
                </div>
                @if (current.type === 'coffee' && coffeeBase() > 0 && waterBase() > 0) {
                  <div>
                    <span class="block text-[#786254]">{{ fr.recipes.ratioLabel }}</span>
                    <span class="font-mono font-bold text-[#8a6321]">
                      {{ coffeeBase() | ratio: waterBase() }}
                    </span>
                  </div>
                } @else {
                  <div>
                    <span class="block text-[#786254]">{{ fr.recipes.createdOn }}</span>
                    <span class="font-bold text-[#2c1e16]">{{ current.createdAt | date: 'dd/MM/yyyy' }}</span>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>

        <div class="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div class="space-y-6 lg:col-span-6">
            <app-ratio-calculator
              [baseYield]="current.yieldAmount"
              [yieldUnit]="current.yieldUnit"
              [ingredients]="current.ingredients"
              (scaledIngredients)="onScaled($event)"
            />

            <app-ingredient-list [ingredients]="displayedIngredients()" />
          </div>

          <div class="space-y-6 lg:col-span-6">
            <div class="rounded-2xl border border-[#e5dacb] bg-[#fffdf9] p-5 shadow-sm">
              <div class="flex items-center justify-between">
                <h2 class="text-lg font-bold text-[#2c1e16]">{{ fr.ratings.title }}</h2>
                <div class="flex items-center gap-2">
                  <app-rating-stars [score]="averageScore()" />
                  <span class="text-xs font-semibold" [appRatingColor]="averageScore()">
                    ({{ ratings().length }} {{ fr.ratings.countLabel }})
                  </span>
                </div>
              </div>

              <div class="mt-4">
                <app-rating-list [ratings]="ratings()" (deleteRating)="onDeleteRating($event)" />
              </div>
            </div>

            <app-rating-form [recipeId]="current.id" (submitRating)="onAddRating($event)" />
          </div>
        </div>

        <details class="mt-8 rounded-2xl border border-[#e5dacb] bg-[#fffdf9] p-4 text-xs text-[#786254]">
          <summary class="cursor-pointer font-semibold">{{ fr.recipes.debugJsonTitle }}</summary>
          <pre class="mt-3 overflow-x-auto rounded-xl bg-[#f5efe6] p-3 text-[11px] text-[#2c1e16]">{{ current | json }}</pre>
        </details>
      }
    </section>
  `,
})
export class RecipeDetailComponent implements OnInit, OnDestroy {
  readonly fr = FR;

  readonly recipe = signal<Recipe | null>(null);
  readonly displayedIngredients = signal<Ingredient[]>([]);
  readonly ratings = signal<Rating[]>([]);
  readonly coffeeBase = signal<number>(0);
  readonly waterBase = signal<number>(0);

  private routeSub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private recipeService: RecipeService,
    private ratingService: RatingService,
    private favoritesService: FavoritesService,
    private ratioService: RatioService
  ) {}

  ngOnInit(): void {
    this.routeSub = this.route.params.subscribe((params) => {
      const id = params['id'];
      if (id) {
        this.loadRecipe(id);
        this.loadRatings(id);
      }
    });
  }

  ngOnDestroy(): void {
    this.routeSub?.unsubscribe();
  }

  averageScore(): number {
    const current = this.recipe();
    if (!current) {
      return 0;
    }
    return this.ratingService.getAverageForRecipe(current.id, this.ratings());
  }

  onScaled(ingredients: Ingredient[]): void {
    this.displayedIngredients.set(ingredients);
  }

  onToggleFavorite(recipe: Recipe): void {
    this.favoritesService.toggleFavorite(recipe).subscribe({
      next: (updated) => this.recipe.set(updated),
      error: () => {},
    });
  }

  onDeleteRecipe(id: string): void {
    if (window.confirm(FR.recipes.deleteConfirm)) {
      this.recipeService.delete(id).subscribe({
        next: () => this.router.navigate(['/recipes']),
        error: () => {},
      });
    }
  }

  onAddRating(payload: Omit<Rating, 'id' | 'date'>): void {
    this.ratingService.create(payload).subscribe({
      next: (created) => this.ratings.update((list) => [created, ...list]),
      error: () => {},
    });
  }

  onDeleteRating(id: string): void {
    this.ratingService.delete(id).subscribe({
      next: () => this.ratings.update((list) => list.filter((r) => r.id !== id)),
      error: () => {},
    });
  }

  private loadRecipe(id: string): void {
    this.recipeService.getById(id).subscribe({
      next: (data) => {
        this.recipe.set(data);
        this.displayedIngredients.set(data.ingredients);
        const coffee = data.ingredients.find((i) => i.name.toLowerCase().includes('café'));
        const water = data.ingredients.find((i) => i.name.toLowerCase().includes('eau'));
        this.coffeeBase.set(coffee?.quantity ?? 0);
        this.waterBase.set(water?.quantity ?? 0);
      },
      error: () => {
        this.router.navigate(['/not-found']);
      },
    });
  }

  private loadRatings(recipeId: string): void {
    this.ratingService.getByRecipeId(recipeId).subscribe({
      next: (list) => this.ratings.set(list),
      error: () => {},
    });
  }
}
