import { Component, Input } from '@angular/core';
import { FR } from '../../../core/i18n/fr';
import { Ingredient } from '../../../models';
import { IngredientItemComponent } from '../ingredient-item/ingredient-item.component';

@Component({
  selector: 'app-ingredient-list',
  standalone: true,
  imports: [IngredientItemComponent],
  template: `
    <div class="rounded-2xl border border-[#e5dacb] bg-[#fffdf9] p-5 shadow-sm">
      <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 class="text-lg font-bold text-[#2c1e16]">{{ fr.recipes.ingredientsTitle }}</h2>

        <div class="inline-flex items-center gap-1 rounded-lg border border-[#e5dacb] bg-[#f5efe6] p-1 text-xs">
          <span class="px-2 text-[#786254]">{{ fr.recipes.unitToggleLabel }}</span>
          <button
            type="button"
            (click)="displayUnit = 'metric'"
            [class]="displayUnit === 'metric' ? 'bg-white text-[#2c1e16] shadow-sm' : 'text-[#786254]'"
            class="rounded-md px-2.5 py-1 font-semibold transition"
          >
            g / ml
          </button>
          <button
            type="button"
            (click)="displayUnit = 'oz'"
            [class]="displayUnit === 'oz' ? 'bg-white text-[#2c1e16] shadow-sm' : 'text-[#786254]'"
            class="rounded-md px-2.5 py-1 font-semibold transition"
          >
            oz
          </button>
        </div>
      </div>

      @if (ingredients.length === 0) {
        <p class="text-sm text-[#786254]">{{ fr.recipes.noIngredients }}</p>
      } @else {
        <ul class="space-y-2">
          @for (item of ingredients; track item.id) {
            <app-ingredient-item [ingredient]="item" [displayUnit]="displayUnit" />
          }
        </ul>
      }
    </div>
  `,
})
export class IngredientListComponent {
  readonly fr = FR;

  @Input() ingredients: Ingredient[] = [];
  displayUnit: 'metric' | 'oz' = 'metric';
}
