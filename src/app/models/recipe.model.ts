import { Ingredient } from './ingredient.model';

export type RecipeType = 'coffee' | 'mocktail';

export interface Recipe {
  id: string;
  name: string;
  type: RecipeType;
  method: string;
  description: string;
  imageUrl: string;
  yieldAmount: number;
  yieldUnit: 'ml' | 'g' | 'oz';
  difficulty: 1 | 2 | 3 | 4 | 5;
  prepTimeMin: number;
  tags: string[];
  ingredients: Ingredient[];
  createdAt: string;
  favorite: boolean;
}

export interface RecipeFilter {
  search: string;
  type: 'all' | RecipeType;
  tag: string;
  onlyFavorites: boolean;
}
