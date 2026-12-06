import { DecimalPipe } from '@angular/common';
import { Component, OnInit, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FR } from '../../core/i18n/fr';
import { RatingService } from '../../core/services/rating.service';
import { RecipeService } from '../../core/services/recipe.service';
import { Recipe } from '../../models';
import { RatingStarsComponent } from '../../shared/components/rating-stars.component';

interface RankedRecipe {
  recipe: Recipe;
  average: number;
  count: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, DecimalPipe, RatingStarsComponent],
  template: `
    <section class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 class="text-2xl font-bold tracking-tight text-[#2c1e16] sm:text-3xl">
        {{ fr.dashboard.title }}
      </h1>
      <p class="mt-1 text-sm text-[#786254]">{{ fr.dashboard.subtitle }}</p>

      <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div class="rounded-2xl border border-[#e5dacb] bg-[#fffdf9] p-5 shadow-sm">
          <span class="text-xs font-semibold uppercase tracking-wide text-[#786254]">
            {{ fr.dashboard.totalRecipes }}
          </span>
          <p class="mt-2 text-3xl font-bold text-[#2c1e16]">{{ totalRecipes() }}</p>
        </div>

        <div class="rounded-2xl border border-[#e5dacb] bg-[#fffdf9] p-5 shadow-sm">
          <span class="text-xs font-semibold uppercase tracking-wide text-[#786254]">
            {{ fr.dashboard.coffeeCount }}
          </span>
          <p class="mt-2 text-3xl font-bold text-[#4a3123]">{{ coffeeCount() }}</p>
          <p class="mt-1 text-xs text-[#8a6321]">
            {{ fr.dashboard.avgCoffee }} :
            <strong>{{ avgCoffee() | number: '1.1-1' }} {{ fr.dashboard.outOfFive }}</strong>
          </p>
        </div>

        <div class="rounded-2xl border border-[#e5dacb] bg-[#fffdf9] p-5 shadow-sm">
          <span class="text-xs font-semibold uppercase tracking-wide text-[#786254]">
            {{ fr.dashboard.mocktailCount }}
          </span>
          <p class="mt-2 text-3xl font-bold text-[#2f7d5b]">{{ mocktailCount() }}</p>
          <p class="mt-1 text-xs text-[#2f7d5b]">
            {{ fr.dashboard.avgMocktail }} :
            <strong>{{ avgMocktail() | number: '1.1-1' }} {{ fr.dashboard.outOfFive }}</strong>
          </p>
        </div>

        <div class="rounded-2xl border border-[#e5dacb] bg-[#fffdf9] p-5 shadow-sm">
          <span class="text-xs font-semibold uppercase tracking-wide text-[#786254]">
            {{ fr.dashboard.totalRatings }}
          </span>
          <p class="mt-2 text-3xl font-bold text-[#c29243]">{{ totalRatings() }}</p>
        </div>
      </div>

      <div class="mt-8 rounded-2xl border border-[#e5dacb] bg-[#fffdf9] p-6 shadow-sm">
        <h2 class="text-lg font-bold text-[#2c1e16]">{{ fr.dashboard.topRecipesTitle }}</h2>

        @if (topThree().length === 0) {
          <p class="mt-3 text-sm text-[#786254]">{{ fr.dashboard.noTopRecipes }}</p>
        } @else {
          <div class="mt-4 divide-y divide-[#efe6d8]">
            @for (item of topThree(); track item.recipe.id; let idx = $index) {
              <div class="flex flex-wrap items-center justify-between gap-4 py-4">
                <div class="flex items-center gap-4">
                  <span class="flex h-8 w-8 items-center justify-center rounded-full bg-[#f3eadc] font-bold text-[#8a6321]">
                    #{{ idx + 1 }}
                  </span>
                  <div>
                    <p class="font-bold text-[#2c1e16]">{{ item.recipe.name }}</p>
                    <p class="text-xs text-[#786254]">
                      {{ item.recipe.type === 'coffee' ? fr.types.coffee : fr.types.mocktail }} · {{ item.recipe.method }}
                    </p>
                  </div>
                </div>

                <div class="flex items-center gap-4">
                  <app-rating-stars [score]="item.average" />
                  <a
                    [routerLink]="['/recipes', item.recipe.id]"
                    class="rounded-xl border border-[#d6c7b4] px-3 py-1.5 text-xs font-semibold text-[#4a3123] hover:bg-[#f3eadc] transition"
                  >
                    {{ fr.dashboard.viewRecipe }}
                  </a>
                </div>
              </div>
            }
          </div>
        }
      </div>
    </section>
  `,
})
export class DashboardComponent implements OnInit {
  readonly fr = FR;

  readonly totalRecipes = computed(() => this.recipeService.recipes().length);
  readonly coffeeCount = computed(
    () => this.recipeService.recipes().filter((r) => r.type === 'coffee').length
  );
  readonly mocktailCount = computed(
    () => this.recipeService.recipes().filter((r) => r.type === 'mocktail').length
  );
  readonly totalRatings = computed(() => this.ratingService.ratings().length);

  readonly avgCoffee = computed(() => this.computeTypeAverage('coffee'));
  readonly avgMocktail = computed(() => this.computeTypeAverage('mocktail'));

  readonly topThree = computed<RankedRecipe[]>(() => {
    const recipes = this.recipeService.recipes();
    const ratings = this.ratingService.ratings();

    return recipes
      .map((recipe) => {
        const recipeRatings = ratings.filter((r) => r.recipeId === recipe.id);
        const average = this.ratingService.getAverageForRecipe(recipe.id, ratings);
        return { recipe, average, count: recipeRatings.length };
      })
      .filter((item) => item.count > 0)
      .sort((a, b) => b.average - a.average || b.count - a.count)
      .slice(0, 3);
  });

  constructor(
    private recipeService: RecipeService,
    private ratingService: RatingService
  ) {}

  ngOnInit(): void {
    this.recipeService.loadAll().subscribe({ error: () => {} });
    this.ratingService.loadAll().subscribe({ error: () => {} });
  }

  private computeTypeAverage(type: 'coffee' | 'mocktail'): number {
    const ids = new Set(
      this.recipeService
        .recipes()
        .filter((r) => r.type === type)
        .map((r) => r.id)
    );
    const matching = this.ratingService.ratings().filter((r) => ids.has(r.recipeId));
    if (matching.length === 0) {
      return 0;
    }
    const sum = matching.reduce((acc, r) => acc + r.score, 0);
    return sum / matching.length;
  }
}
