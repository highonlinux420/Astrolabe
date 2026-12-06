import { Pipe, PipeTransform } from '@angular/core';
import { Recipe, RecipeFilter } from '../../models';

@Pipe({
  name: 'filterRecipes',
  standalone: true,
})
export class FilterRecipesPipe implements PipeTransform {
  transform(recipes: Recipe[] | null | undefined, filter: RecipeFilter): Recipe[] {
    if (!recipes) {
      return [];
    }
    const query = filter.search.trim().toLowerCase();

    return recipes.filter((recipe) => {
      if (filter.type !== 'all' && recipe.type !== filter.type) {
        return false;
      }
      if (filter.onlyFavorites && !recipe.favorite) {
        return false;
      }
      if (filter.tag && !recipe.tags.includes(filter.tag)) {
        return false;
      }
      if (!query) {
        return true;
      }
      const matchesName = recipe.name.toLowerCase().includes(query);
      const matchesMethod = recipe.method.toLowerCase().includes(query);
      const matchesTag = recipe.tags.some((t) => t.toLowerCase().includes(query));
      return matchesName || matchesMethod || matchesTag;
    });
  }
}
