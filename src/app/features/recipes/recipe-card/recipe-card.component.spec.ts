import { LOCALE_ID } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Recipe } from '../../../models';
import { RecipeCardComponent } from './recipe-card.component';

registerLocaleData(localeFr);

describe('RecipeCardComponent', () => {
  const sampleRecipe: Recipe = {
    id: '1',
    name: 'V60 Éthiopie',
    type: 'coffee',
    method: 'Extraction douce',
    description: 'Notes florales de jasmin et bergamote.',
    imageUrl: 'https://example.com/v60.jpg',
    yieldAmount: 288,
    yieldUnit: 'ml',
    difficulty: 3,
    prepTimeMin: 4,
    tags: ['filtre', 'floral'],
    ingredients: [],
    createdAt: '2026-11-01T10:00:00.000Z',
    favorite: false,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipeCardComponent],
      providers: [provideRouter([]), { provide: LOCALE_ID, useValue: 'fr-FR' }],
    }).compileComponents();
  });

  it('should display recipe name and emit toggleFavorite on click', () => {
    const fixture = TestBed.createComponent(RecipeCardComponent);
    fixture.componentInstance.recipe = sampleRecipe;
    fixture.componentInstance.averageRating = 4.5;
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('V60 Éthiopie');

    let emitted: Recipe | undefined;
    fixture.componentInstance.toggleFavorite.subscribe((r) => (emitted = r));

    const favButton = el.querySelector('button');
    favButton?.click();
    expect(emitted?.id).toBe('1');
  });
});
