import { RatioService } from '../../core/services/ratio.service';
import { RatioPipe } from './ratio.pipe';
import { TruncatePipe } from './truncate.pipe';
import { UnitConvertPipe } from './unit-convert.pipe';

describe('Shared Pipes', () => {
  const ratioService = new RatioService();

  it('RatioPipe should format 18 and 288 as 1:16', () => {
    const pipe = new RatioPipe(ratioService);
    expect(pipe.transform(18, 288)).toBe('1:16');
  });

  it('UnitConvertPipe should convert g to oz', () => {
    const pipe = new UnitConvertPipe(ratioService);
    expect(pipe.transform(28.3495, 'g', 'oz')).toBe(1);
  });

  it('TruncatePipe should shorten long strings', () => {
    const pipe = new TruncatePipe();
    expect(pipe.transform('Bonjour laboratoire', 10)).toBe('Bonjour l…');
  });
});
