import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FR } from '../../../core/i18n/fr';
import { IngredientUnit } from '../../../models';

@Component({
  selector: 'app-ingredient-form-row',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div [formGroup]="ingredientGroup" class="rounded-xl border border-[#efe6d8] bg-white p-3">
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-start">
        <div class="sm:col-span-6">
          <label class="mb-1 block text-[11px] font-semibold text-[#786254]">
            {{ fr.forms.ingredientName }}
          </label>
          <input
            type="text"
            formControlName="name"
            class="w-full rounded-lg border border-[#d6c7b4] px-3 py-1.5 text-sm text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
          />
          @if (nameCtrl?.touched && nameCtrl?.hasError('required')) {
            <p class="mt-1 text-xs text-red-600">{{ fr.forms.errors.required }}</p>
          }
          @if (nameCtrl?.hasError('noAlcohol')) {
            <p class="mt-1 text-xs font-medium text-red-700">{{ fr.forms.errors.noAlcohol }}</p>
          }
        </div>

        <div class="sm:col-span-3">
          <label class="mb-1 block text-[11px] font-semibold text-[#786254]">
            {{ fr.forms.ingredientQty }}
          </label>
          <input
            type="number"
            step="0.5"
            formControlName="quantity"
            class="w-full rounded-lg border border-[#d6c7b4] px-3 py-1.5 text-sm text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
          />
          @if (qtyCtrl?.touched && qtyCtrl?.hasError('positiveQuantity')) {
            <p class="mt-1 text-xs text-red-600">{{ fr.forms.errors.positiveQuantity }}</p>
          }
        </div>

        <div class="sm:col-span-2">
          <label class="mb-1 block text-[11px] font-semibold text-[#786254]">
            {{ fr.forms.ingredientUnit }}
          </label>
          <select
            formControlName="unit"
            class="w-full rounded-lg border border-[#d6c7b4] px-2 py-1.5 text-sm text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
          >
            @for (u of units; track u) {
              <option [value]="u">{{ fr.units[u] }}</option>
            }
          </select>
        </div>

        <div class="sm:col-span-1 flex sm:justify-end sm:pt-5">
          <button
            type="button"
            [disabled]="!canRemove"
            (click)="remove.emit()"
            class="rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40 transition"
            [title]="fr.forms.removeIngredient"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  `,
})
export class IngredientFormRowComponent {
  readonly fr = FR;
  readonly units: IngredientUnit[] = ['g', 'ml', 'oz', 'tsp', 'dash', 'piece'];

  @Input({ required: true }) ingredientGroup!: FormGroup;
  @Input() canRemove = true;
  @Output() remove = new EventEmitter<void>();

  get nameCtrl() {
    return this.ingredientGroup.get('name');
  }

  get qtyCtrl() {
    return this.ingredientGroup.get('quantity');
  }
}
