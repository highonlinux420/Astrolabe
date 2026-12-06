import { Pipe, PipeTransform } from '@angular/core';
import { RatioService } from '../../core/services/ratio.service';

@Pipe({
  name: 'ratio',
  standalone: true,
})
export class RatioPipe implements PipeTransform {
  constructor(private ratioService: RatioService) {}

  transform(baseAmount: number | null | undefined, liquidAmount: number | null | undefined): string {
    if (!baseAmount || !liquidAmount) {
      return '—';
    }
    return this.ratioService.formatRatio(baseAmount, liquidAmount);
  }
}
