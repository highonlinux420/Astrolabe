export type IngredientUnit = 'g' | 'ml' | 'oz' | 'tsp' | 'dash' | 'piece';

export interface Ingredient {
  id: string;
  name: string;
  quantity: number;
  unit: IngredientUnit;
}
