import { AsyncPipe } from '@angular/common';
import { Component, OnInit, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FR } from '../../../core/i18n/fr';
import { FavoritesService } from '../../../core/services/favorites.service';
import { LoadingService } from '../../../core/services/loading.service';
import { RatingService } from '../../../core/services/rating.service';
import { RecipeService } from '../../../core/services/recipe.service';
import { Recipe, RecipeFilter } from '../../../models';
import { IfRoleDirective } from '../../../shared/directives/if-role.directive';
import { FilterRecipesPipe } from '../../../shared/pipes/filter-recipes.pipe';
import { RecipeCardComponent } from '../recipe-card/recipe-card.component';
import { RecipeFilterBarComponent } from '../recipe-filter-bar/recipe-filter-bar.component';

@Component({
  selector: 'app-recipe-list',
  standalone: true,
  imports: [
    AsyncPipe,
    RouterLink,
    RecipeCardComponent,
    RecipeFilterBarComponent,
    FilterRecipesPipe,
    IfRoleDirective,
  ],
  template: `
    <section class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 class="text-2xl font-bold tracking-tight text-[#2c1e16] sm:text-3xl">
            {{ fr.recipes.pageTitle }}
          </h1>
          <p class="mt-1 text-sm text-[#786254]">{{ fr.recipes.pageSubtitle }}</p>
        </div>

        <a
          *appIfRole="'admin'"
          routerLink="/recipes/new"
          class="inline-flex items-center justify-center rounded-xl bg-[#4a3123] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#352218] transition"
        >
          + {{ fr.nav.newRecipe }}
        </a>
      </div>

      <app-recipe-filter-bar
        [availableTags]="availableTags()"
        (filterChange)="onFilterChange($event)"
      />

      @if (recipes$ | async; as allRecipes) {
        @let filtered = (allRecipes | filterRecipes: currentFilter());

        <div class="mt-4 flex items-center justify-between text-xs text-[#786254]">
          <span>{{ filtered.length }} {{ fr.recipes.countLabel }}</span>
        </div>

        @if (loadingService.isLoading() && allRecipes.length === 0) {
          <div class="mt-12 rounded-2xl border border-[#e5dacb] bg-[#fffdf9] p-10 text-center text-sm text-[#786254]">
            {{ fr.recipes.loading }}
          </div>
        } @else if (filtered.length === 0) {
          <div class="mt-8 rounded-2xl border border-dashed border-[#d6c7b4] bg-[#fffdf9] p-12 text-center">
            <h2 class="text-lg font-semibold text-[#2c1e16]">{{ fr.recipes.emptyTitle }}</h2>
            <p class="mt-1 text-sm text-[#786254]">{{ fr.recipes.emptyDescription }}</p>
          </div>
        } @else {
          <div class="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            @for (recipe of filtered; track recipe.id) {
              <app-recipe-card
                [recipe]="recipe"
                [averageRating]="getAverage(recipe.id)"
                (toggleFavorite)="onToggleFavorite($event)"
              />
            }
          </div>
        }
      }
    </section>
  `,
})
export class RecipeListComponent implements OnInit {
  readonly fr = FR;
  readonly currentFilter = signal<RecipeFilter>({
    search: '',
    type: 'all',
    tag: '',
    onlyFavorites: false,
  });

  readonly availableTags = computed(() => {
    const tags = new Set<string>();
    for (const recipe of this.recipeService.recipes()) {
      for (const tag of recipe.tags) {
        tags.add(tag);
      }
    }
    return Array.from(tags).sort((a, b) => a.localeCompare(b, 'fr'));
  });

  readonly recipes$;

  constructor(
    private recipeService: RecipeService,
    private ratingService: RatingService,
    private favoritesService: FavoritesService,
    public loadingService: LoadingService
  ) {
    this.recipes$ = this.recipeService.recipes$;
  }

  ngOnInit(): void {
    this.recipeService.loadAll().subscribe({ error: () => {} });
    this.ratingService.loadAll().subscribe({ error: () => {} });
  }

  onFilterChange(filter: RecipeFilter): void {
    this.currentFilter.set(filter);
  }

  onToggleFavorite(recipe: Recipe): void {
    this.favoritesService.toggleFavorite(recipe).subscribe({ error: () => {} });
  }

  getAverage(recipeId: string): number {
    return this.ratingService.getAverageForRecipe(recipeId);
  }
}
