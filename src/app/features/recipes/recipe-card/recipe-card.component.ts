import { DecimalPipe, NgClass, NgStyle, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FR } from '../../../core/i18n/fr';
import { Recipe } from '../../../models';
import { RatingStarsComponent } from '../../../shared/components/rating-stars.component';
import { HighlightDirective } from '../../../shared/directives/highlight.directive';
import { TruncatePipe } from '../../../shared/pipes/truncate.pipe';

@Component({
  selector: 'app-recipe-card',
  standalone: true,
  imports: [
    RouterLink,
    NgClass,
    NgStyle,
    UpperCasePipe,
    TitleCasePipe,
    DecimalPipe,
    TruncatePipe,
    HighlightDirective,
    RatingStarsComponent,
  ],
  template: `
    <article
      appHighlight
      class="flex h-full flex-col overflow-hidden rounded-2xl border border-[#e5dacb] bg-[#fffdf9] shadow-sm transition-shadow hover:shadow-md"
    >
      <div class="relative h-44 w-full overflow-hidden bg-[#f3eadc]">
        <img
          [src]="recipe.imageUrl"
          [alt]="recipe.name"
          class="h-full w-full object-cover"
          loading="lazy"
        />
        <span
          class="absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wider shadow-sm"
          [ngClass]="
            recipe.type === 'coffee'
              ? 'bg-[#4a3123] text-[#faf6f0]'
              : 'bg-[#2f7d5b] text-white'
          "
        >
          {{ (recipe.type === 'coffee' ? fr.types.coffee : fr.types.mocktail) | uppercase }}
        </span>

        <button
          type="button"
          (click)="onToggleFavorite($event)"
          class="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-sm shadow transition hover:scale-105"
          [ngStyle]="{ color: recipe.favorite ? '#b91c1c' : '#9c8574' }"
          [title]="fr.nav.favorites"
        >
          {{ recipe.favorite ? '♥' : '♡' }}
        </button>
      </div>

      <div class="flex flex-1 flex-col p-4">
        <div class="flex items-start justify-between gap-2">
          <h2 class="text-base font-bold text-[#2c1e16] leading-snug">
            <a [routerLink]="['/recipes', recipe.id]" class="hover:text-[#c29243] transition">
              {{ recipe.name }}
            </a>
          </h2>
        </div>

        <p class="mt-1 text-xs font-medium text-[#8a6321]">
          {{ recipe.method | titlecase }}
        </p>

        <p class="mt-2 flex-1 text-sm text-[#5c4638]">
          {{ recipe.description | truncate: 95 }}
        </p>

        <div class="mt-3 flex flex-wrap gap-1.5">
          @for (tag of recipe.tags.slice(0, 3); track tag) {
            <span class="rounded-md bg-[#f5efe6] px-2 py-0.5 text-[11px] text-[#6b4d37]">
              #{{ tag }}
            </span>
          }
        </div>

        <div class="mt-4 flex items-center justify-between border-t border-[#efe6d8] pt-3 text-xs text-[#786254]">
          <app-rating-stars [score]="averageRating" />
          <span class="font-medium">
            {{ recipe.yieldAmount | number: '1.0-0' }} {{ recipe.yieldUnit }} · {{ recipe.prepTimeMin }} {{ fr.recipes.minutes }}
          </span>
        </div>
      </div>
    </article>
  `,
})
export class RecipeCardComponent {
  readonly fr = FR;

  @Input({ required: true }) recipe!: Recipe;
  @Input() averageRating = 0;
  @Output() toggleFavorite = new EventEmitter<Recipe>();

  onToggleFavorite(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.toggleFavorite.emit(this.recipe);
  }
}
