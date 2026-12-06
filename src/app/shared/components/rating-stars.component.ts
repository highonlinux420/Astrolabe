import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RatingColorDirective } from '../directives/rating-color.directive';

@Component({
  selector: 'app-rating-stars',
  standalone: true,
  imports: [RatingColorDirective],
  template: `
    <div class="inline-flex items-center gap-1">
      @for (star of stars; track star) {
        <button
          type="button"
          [disabled]="!interactive"
          (click)="onSelect(star)"
          class="text-base leading-none transition-transform"
          [class.cursor-pointer]="interactive"
          [class.hover:scale-110]="interactive"
          [class.cursor-default]="!interactive"
          [attr.aria-label]="star + ' / 5'"
        >
          <span [class]="star <= roundedScore ? 'text-[#c29243]' : 'text-[#ddd1c1]'">★</span>
        </button>
      }
      @if (showNumeric && score > 0) {
        <span class="ml-1 text-xs font-semibold" [appRatingColor]="score">
          {{ score.toFixed(1).replace('.', ',') }}
        </span>
      }
    </div>
  `,
})
export class RatingStarsComponent {
  @Input() score = 0;
  @Input() interactive = false;
  @Input() showNumeric = true;
  @Output() scoreChange = new EventEmitter<1 | 2 | 3 | 4 | 5>();

  readonly stars: Array<1 | 2 | 3 | 4 | 5> = [1, 2, 3, 4, 5];

  get roundedScore(): number {
    return Math.round(this.score);
  }

  onSelect(star: 1 | 2 | 3 | 4 | 5): void {
    if (this.interactive) {
      this.scoreChange.emit(star);
    }
  }
}
