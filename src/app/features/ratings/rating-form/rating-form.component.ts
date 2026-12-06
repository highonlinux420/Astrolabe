import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FR } from '../../../core/i18n/fr';
import { Rating } from '../../../models';
import { RatingStarsComponent } from '../../../shared/components/rating-stars.component';

@Component({
  selector: 'app-rating-form',
  standalone: true,
  imports: [ReactiveFormsModule, RatingStarsComponent],
  template: `
    <form
      [formGroup]="form"
      (ngSubmit)="onSubmit()"
      class="rounded-2xl border border-[#e5dacb] bg-[#fffdf9] p-5 shadow-sm"
    >
      <h3 class="text-base font-bold text-[#2c1e16]">{{ fr.ratings.addTitle }}</h3>

      <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label for="tasterName" class="mb-1 block text-xs font-semibold text-[#6b4d37]">
            {{ fr.ratings.tasterName }}
          </label>
          <input
            id="tasterName"
            type="text"
            formControlName="tasterName"
            [placeholder]="fr.ratings.tasterPlaceholder"
            class="w-full rounded-xl border border-[#d6c7b4] bg-white px-3 py-2 text-sm text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
          />
          @if (form.get('tasterName')?.touched && form.get('tasterName')?.invalid) {
            <p class="mt-1 text-xs text-red-600">{{ fr.forms.errors.minLength }}</p>
          }
        </div>

        <div>
          <span class="mb-1 block text-xs font-semibold text-[#6b4d37]">
            {{ fr.ratings.scoreLabel }}
          </span>
          <div class="flex h-9 items-center">
            <app-rating-stars
              [score]="form.get('score')?.value ?? 5"
              [interactive]="true"
              [showNumeric]="false"
              (scoreChange)="onScoreSelect($event)"
            />
          </div>
        </div>
      </div>

      <div class="mt-4">
        <label for="note" class="mb-1 block text-xs font-semibold text-[#6b4d37]">
          {{ fr.ratings.noteLabel }}
        </label>
        <textarea
          id="note"
          rows="3"
          formControlName="note"
          [placeholder]="fr.ratings.notePlaceholder"
          class="w-full rounded-xl border border-[#d6c7b4] bg-white px-3 py-2 text-sm text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
        ></textarea>
        @if (form.get('note')?.touched && form.get('note')?.invalid) {
          <p class="mt-1 text-xs text-red-600">{{ fr.forms.errors.required }}</p>
        }
      </div>

      <div class="mt-4 flex justify-end">
        <button
          type="submit"
          [disabled]="form.invalid"
          class="rounded-xl bg-[#4a3123] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#352218] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {{ fr.ratings.submit }}
        </button>
      </div>
    </form>
  `,
})
export class RatingFormComponent {
  readonly fr = FR;

  @Input({ required: true }) recipeId!: string;
  @Output() submitRating = new EventEmitter<Omit<Rating, 'id' | 'date'>>();

  readonly form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      tasterName: ['', [Validators.required, Validators.minLength(3)]],
      score: [5, [Validators.required, Validators.min(1), Validators.max(5)]],
      note: ['', [Validators.required, Validators.minLength(3)]],
    });
  }

  onScoreSelect(score: 1 | 2 | 3 | 4 | 5): void {
    this.form.patchValue({ score });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { tasterName, score, note } = this.form.value;
    this.submitRating.emit({
      recipeId: this.recipeId,
      tasterName: String(tasterName).trim(),
      score: score as 1 | 2 | 3 | 4 | 5,
      note: String(note).trim(),
    });
    this.form.reset({ tasterName: '', score: 5, note: '' });
  }
}
