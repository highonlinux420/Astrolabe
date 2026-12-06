import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Recipe } from '../../models';
import { RecipeService } from './recipe.service';

describe('RecipeService', () => {
  let service: RecipeService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(RecipeService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should load recipes via GET /api/recipes and update store', () => {
    const mockRecipes: Recipe[] = [
      {
        id: '1',
        name: 'V60 Test',
        type: 'coffee',
        method: 'V60',
        description: 'Description test',
        imageUrl: '',
        yieldAmount: 288,
        yieldUnit: 'ml',
        difficulty: 2,
        prepTimeMin: 4,
        tags: ['filtre'],
        ingredients: [],
        createdAt: '2026-11-01T00:00:00.000Z',
        favorite: false,
      },
    ];

    service.loadAll().subscribe((res) => {
      expect(res.length).toBe(1);
      expect(res[0].name).toBe('V60 Test');
    });

    const req = httpMock.expectOne('/api/recipes');
    expect(req.request.method).toBe('GET');
    req.flush(mockRecipes);

    expect(service.recipes().length).toBe(1);
  });
});
