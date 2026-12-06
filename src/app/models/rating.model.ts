export interface Rating {
  id: string;
  recipeId: string;
  score: 1 | 2 | 3 | 4 | 5;
  note: string;
  tasterName: string;
  date: string;
}
