import { AbstractControl, AsyncValidatorFn, ValidationErrors, ValidatorFn } from '@angular/forms';
import { map, of, switchMap, timer } from 'rxjs';
import { RatioService } from '../../../core/services/ratio.service';
import { RecipeService } from '../../../core/services/recipe.service';
import { Ingredient } from '../../../models';

const FORBIDDEN_WORDS = ['spam', 'interdit', 'arnaque', 'fake'];

const ALCOHOL_TERMS = [
  'rhum',
  'vodka',
  'gin',
  'whisky',
  'whiskey',
  'tequila',
  'vin',
  'bière',
  'biere',
  'champagne',
  'liqueur',
  'cognac',
  'bourbon',
  'prosecco',
  'spritz alcoolisé',
  'aperol',
  'campari',
  'alcool',
];

export function forbiddenWordsValidator(words: string[] = FORBIDDEN_WORDS): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '').trim().toLowerCase();
    if (!value) {
      return null;
    }
    const found = words.find((w) => value.includes(w.toLowerCase()));
    return found ? { forbiddenWords: { word: found } } : null;
  };
}

export function positiveQuantityValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = Number(control.value);
    if (control.value === null || control.value === '') {
      return null;
    }
    return Number.isFinite(value) && value > 0 ? null : { positiveQuantity: true };
  };
}

export function noAlcoholValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '').trim().toLowerCase();
    if (!value) {
      return null;
    }
    const found = ALCOHOL_TERMS.find((term) => {
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`\\b${escaped}\\b`, 'i').test(value);
    });
    return found ? { noAlcohol: { term: found } } : null;
  };
}

export function ratioRangeValidator(ratioService: RatioService): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const type = group.get('type')?.value;
    if (type !== 'coffee') {
      return null;
    }
    const ingredients = (group.get('ingredients')?.value ?? []) as Ingredient[];
    const ratio = ratioService.computeCoffeeWaterRatio(ingredients);
    if (ratio === null) {
      return null;
    }
    if (ratio < 1 || ratio > 25) {
      return { ratioRange: { ratio } };
    }
    return null;
  };
}

export function uniqueRecipeNameValidator(
  recipeService: RecipeService,
  getExcludeId: () => string | undefined
): AsyncValidatorFn {
  return (control: AbstractControl) => {
    const value = String(control.value ?? '').trim();
    if (value.length < 3) {
      return of(null);
    }
    return timer(300).pipe(
      switchMap(() => recipeService.isNameTaken(value, getExcludeId())),
      map((taken) => (taken ? { uniqueName: true } : null))
    );
  };
}
