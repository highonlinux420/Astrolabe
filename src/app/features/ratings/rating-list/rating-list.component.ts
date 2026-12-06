import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FR } from '../../../core/i18n/fr';
import { Rating } from '../../../models';
import { RatingStarsComponent } from '../../../shared/components/rating-stars.component';
import { IfRoleDirective } from '../../../shared/directives/if-role.directive';

@Component({
  selector: 'app-rating-list',
  standalone: true,
  imports: [DatePipe, RatingStarsComponent, IfRoleDirective],
  template: `
    <div class="space-y-3">
      @if (ratings.length === 0) {
        <p class="rounded-xl border border-dashed border-[#d6c7b4] p-4 text-center text-sm text-[#786254]">
          {{ fr.ratings.noRatings }}
        </p>
      } @else {
        @for (rating of ratings; track rating.id) {
          <div class="rounded-xl border border-[#efe6d8] bg-white p-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-3">
                <span class="text-sm font-bold text-[#2c1e16]">{{ rating.tasterName }}</span>
                <app-rating-stars [score]="rating.score" [showNumeric]="false" />
              </div>
              <div class="flex items-center gap-3">
                <span class="text-xs text-[#786254]">{{ rating.date | date: 'dd/MM/yyyy' }}</span>
                <button
                  *appIfRole="'admin'"
                  type="button"
                  (click)="onDelete(rating.id)"
                  class="text-xs font-medium text-red-600 hover:underline"
                >
                  {{ fr.recipes.delete }}
                </button>
              </div>
            </div>
            <p class="mt-2 text-sm text-[#4a3123]">{{ rating.note }}</p>
          </div>
        }
      }
    </div>
  `,
})
export class RatingListComponent {
  readonly fr = FR;

  @Input() ratings: Rating[] = [];
  @Output() deleteRating = new EventEmitter<string>();

  onDelete(id: string): void {
    if (window.confirm(FR.ratings.deleteConfirm)) {
      this.deleteRating.emit(id);
    }
  }
}
