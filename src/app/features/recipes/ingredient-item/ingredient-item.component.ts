import { DecimalPipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FR } from '../../../core/i18n/fr';
import { Ingredient, IngredientUnit } from '../../../models';
import { UnitConvertPipe } from '../../../shared/pipes/unit-convert.pipe';

@Component({
  selector: 'app-ingredient-item',
  standalone: true,
  imports: [DecimalPipe, UnitConvertPipe],
  template: `
    <li class="flex items-center justify-between rounded-xl border border-[#efe6d8] bg-white px-3.5 py-2.5 text-sm">
      <span class="font-medium text-[#2c1e16]">{{ ingredient.name }}</span>
      <span class="font-mono font-semibold text-[#8a6321]">
        @if (displayUnit === 'oz' && (ingredient.unit === 'ml' || ingredient.unit === 'g')) {
          {{ ingredient.quantity | unitConvert: ingredient.unit : 'oz' | number: '1.0-2' }}
          {{ fr.units.oz }}
        } @else {
          {{ ingredient.quantity | number: '1.0-2' }}
          {{ getUnitLabel(ingredient.unit) }}
        }
      </span>
    </li>
  `,
})
export class IngredientItemComponent {
  readonly fr = FR;

  @Input({ required: true }) ingredient!: Ingredient;
  @Input() displayUnit: 'metric' | 'oz' = 'metric';

  getUnitLabel(unit: IngredientUnit): string {
    return this.fr.units[unit];
  }
}
