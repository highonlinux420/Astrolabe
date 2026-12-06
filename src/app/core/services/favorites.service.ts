import { Injectable, computed } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Recipe } from '../../models';
import { FR } from '../i18n/fr';
import { RecipeService } from './recipe.service';
import { ToastService } from './toast.service';

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {
  readonly favoriteRecipes = computed(() =>
    this.recipeService.recipes().filter((r) => r.favorite)
  );
  readonly favoriteCount = computed(() => this.favoriteRecipes().length);

  constructor(
    private recipeService: RecipeService,
    private toastService: ToastService
  ) {}

  toggleFavorite(recipe: Recipe): Observable<Recipe> {
    const nextState = !recipe.favorite;
    return this.recipeService.update(recipe.id, { favorite: nextState }).pipe(
      tap(() => {
        this.toastService.info(
          nextState ? FR.recipes.favoriteAdded : FR.recipes.favoriteRemoved
        );
      })
    );
  }
}
