import { Pipe, PipeTransform } from '@angular/core';
import { RatioService } from '../../core/services/ratio.service';
import { IngredientUnit } from '../../models';

@Pipe({
  name: 'unitConvert',
  standalone: true,
})
export class UnitConvertPipe implements PipeTransform {
  constructor(private ratioService: RatioService) {}

  transform(quantity: number, from: IngredientUnit, to: IngredientUnit): number {
    return this.ratioService.convertUnit(quantity, from, to).quantity;
  }
}
