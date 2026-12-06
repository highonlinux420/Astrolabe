import { TestBed } from '@angular/core/testing';
import { Ingredient } from '../../models';
import { RatioService } from './ratio.service';

describe('RatioService', () => {
  let service: RatioService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RatioService);
  });

  it('should format a 1:16 coffee ratio', () => {
    expect(service.formatRatio(18, 288)).toBe('1:16');
  });

  it('should scale ingredients proportionally', () => {
    const ingredients: Ingredient[] = [
      { id: '1', name: 'Café moulu', quantity: 18, unit: 'g' },
      { id: '2', name: 'Eau filtrée', quantity: 288, unit: 'ml' },
    ];
    const scaled = service.scaleIngredients(ingredients, 288, 576);
    expect(scaled[0].quantity).toBe(36);
    expect(scaled[1].quantity).toBe(576);
  });

  it('should convert ml to oz and back', () => {
    const inOz = service.convertUnit(295.735, 'ml', 'oz');
    expect(inOz.quantity).toBe(10);
    expect(inOz.unit).toBe('oz');
  });
});
