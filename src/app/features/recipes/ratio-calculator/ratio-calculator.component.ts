import { DecimalPipe } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FR } from '../../../core/i18n/fr';
import { RatioService } from '../../../core/services/ratio.service';
import { Ingredient } from '../../../models';

@Component({
  selector: 'app-ratio-calculator',
  standalone: true,
  imports: [FormsModule, DecimalPipe],
  template: `
    <div class="rounded-2xl border border-[#c29243]/40 bg-[#fef9ec] p-5 shadow-sm">
      <h2 class="text-base font-bold text-[#2c1e16]">{{ fr.calculator.title }}</h2>
      <p class="mt-1 text-xs text-[#786254]">{{ fr.calculator.subtitle }}</p>

      <div class="mt-4 flex flex-wrap items-end gap-4">
        <div>
          <label for="targetYield" class="mb-1 block text-xs font-semibold text-[#6b4d37]">
            {{ fr.calculator.targetYield }} ({{ yieldUnit }})
          </label>
          <input
            id="targetYield"
            type="number"
            min="1"
            step="10"
            [(ngModel)]="targetYield"
            (ngModelChange)="onScaleChange()"
            class="w-32 rounded-xl border border-[#d6c7b4] bg-white px-3 py-2 text-sm font-semibold text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
          />
        </div>

        <div class="text-xs text-[#6b4d37]">
          <span class="block font-semibold">{{ fr.calculator.factorLabel }}</span>
          <span class="font-mono text-sm font-bold text-[#8a6321]">
            × {{ factor | number: '1.2-2' }}
          </span>
        </div>

        <button
          type="button"
          (click)="onReset()"
          class="rounded-xl border border-[#d6c7b4] bg-white px-3 py-2 text-xs font-semibold text-[#4a3123] hover:bg-[#f3eadc] transition"
        >
          {{ fr.calculator.reset }}
        </button>
      </div>
    </div>
  `,
})
export class RatioCalculatorComponent implements OnChanges {
  readonly fr = FR;

  @Input() baseYield = 100;
  @Input() yieldUnit = 'ml';
  @Input() ingredients: Ingredient[] = [];
  @Output() scaledIngredients = new EventEmitter<Ingredient[]>();

  targetYield = 100;

  constructor(private ratioService: RatioService) {}

  ngOnChanges(): void {
    this.targetYield = this.baseYield;
  }

  get factor(): number {
    if (!this.baseYield || this.baseYield <= 0) {
      return 1;
    }
    return this.targetYield / this.baseYield;
  }

  onScaleChange(): void {
    if (!this.targetYield || this.targetYield <= 0) {
      return;
    }
    const scaled = this.ratioService.scaleIngredients(
      this.ingredients,
      this.baseYield,
      this.targetYield
    );
    this.scaledIngredients.emit(scaled);
  }

  onReset(): void {
    this.targetYield = this.baseYield;
    this.scaledIngredients.emit(this.ingredients);
  }
}
