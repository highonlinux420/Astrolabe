import { Injectable } from '@angular/core';
import { Ingredient, IngredientUnit } from '../../models';

const ML_PER_OZ = 29.5735;
const G_PER_OZ = 28.3495;

@Injectable({
  providedIn: 'root',
})
export class RatioService {
  /**
   * Computes a simplified 1:X ratio string (e.g. 18g coffee, 288g water -> "1:16").
   */
  formatRatio(baseAmount: number, liquidAmount: number): string {
    if (!baseAmount || baseAmount <= 0 || !liquidAmount || liquidAmount <= 0) {
      return '—';
    }
    const ratio = liquidAmount / baseAmount;
    const formatted = Number.isInteger(ratio) ? ratio.toString() : ratio.toFixed(1).replace('.', ',');
    return `1:${formatted}`;
  }

  /**
   * Parses a ratio string like "1:16" into its numeric multiplier (16).
   */
  parseRatio(ratioText: string): number | null {
    const match = /^\s*1\s*:\s*(\d+(?:[.,]\d+)?)\s*$/.exec(ratioText);
    if (!match) {
      return null;
    }
    const value = Number.parseFloat(match[1].replace(',', '.'));
    return Number.isFinite(value) && value > 0 ? value : null;
  }

  /**
   * Computes the coffee:water ratio for a list of ingredients.
   */
  computeCoffeeWaterRatio(ingredients: Ingredient[]): number | null {
    let coffeeGrams = 0;
    let waterMl = 0;

    for (const item of ingredients) {
      const lower = item.name.toLowerCase();
      if (lower.includes('café') || lower.includes('cafe') || lower.includes('espresso')) {
        coffeeGrams += this.toMetricValue(item.quantity, item.unit);
      } else if (lower.includes('eau')) {
        waterMl += this.toMetricValue(item.quantity, item.unit);
      }
    }

    if (coffeeGrams <= 0 || waterMl <= 0) {
      return null;
    }
    return waterMl / coffeeGrams;
  }

  /**
   * Scales an ingredient list proportionally from baseYield to targetYield.
   */
  scaleIngredients(ingredients: Ingredient[], baseYield: number, targetYield: number): Ingredient[] {
    if (!baseYield || baseYield <= 0 || !targetYield || targetYield <= 0) {
      return ingredients;
    }
    const factor = targetYield / baseYield;
    return ingredients.map((ing) => ({
      ...ing,
      quantity: Math.round(ing.quantity * factor * 100) / 100,
    }));
  }

  /**
   * Converts between ml <-> oz and g <-> oz. Non-convertible units are returned unchanged.
   */
  convertUnit(quantity: number, from: IngredientUnit, to: IngredientUnit): { quantity: number; unit: IngredientUnit } {
    if (from === to) {
      return { quantity, unit: to };
    }
    if (from === 'ml' && to === 'oz') {
      return { quantity: Math.round((quantity / ML_PER_OZ) * 100) / 100, unit: 'oz' };
    }
    if (from === 'oz' && to === 'ml') {
      return { quantity: Math.round(quantity * ML_PER_OZ * 10) / 10, unit: 'ml' };
    }
    if (from === 'g' && to === 'oz') {
      return { quantity: Math.round((quantity / G_PER_OZ) * 100) / 100, unit: 'oz' };
    }
    if (from === 'oz' && to === 'g') {
      return { quantity: Math.round(quantity * G_PER_OZ * 10) / 10, unit: 'g' };
    }
    return { quantity, unit: from };
  }

  private toMetricValue(quantity: number, unit: IngredientUnit): number {
    if (unit === 'oz') {
      return quantity * G_PER_OZ;
    }
    return quantity;
  }
}
