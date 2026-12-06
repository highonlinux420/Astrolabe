import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FR } from '../../../core/i18n/fr';
import { RecipeFilter } from '../../../models';
import { AutofocusDirective } from '../../../shared/directives/autofocus.directive';

@Component({
  selector: 'app-recipe-filter-bar',
  standalone: true,
  imports: [FormsModule, AutofocusDirective],
  template: `
    <form
      #filterForm="ngForm"
      class="rounded-2xl border border-[#e5dacb] bg-[#fffdf9] p-4 shadow-sm"
    >
      <div class="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
        <div class="md:col-span-5">
          <label for="search" class="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#786254]">
            {{ fr.nav.recipes }}
          </label>
          <input
            id="search"
            name="search"
            type="text"
            appAutofocus
            [(ngModel)]="filter.search"
            (ngModelChange)="emitFilter()"
            [placeholder]="fr.recipes.searchPlaceholder"
            class="w-full rounded-xl border border-[#d6c7b4] bg-white px-3.5 py-2 text-sm text-[#2c1e16] placeholder-[#a08c7d] focus:border-[#c29243] focus:outline-none"
          />
        </div>

        <div class="md:col-span-3">
          <label for="type" class="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#786254]">
            {{ fr.recipes.filterTypeLabel }}
          </label>
          <select
            id="type"
            name="type"
            [(ngModel)]="filter.type"
            (ngModelChange)="emitFilter()"
            class="w-full rounded-xl border border-[#d6c7b4] bg-white px-3 py-2 text-sm text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
          >
            <option value="all">{{ fr.types.all }}</option>
            <option value="coffee">{{ fr.types.coffee }}</option>
            <option value="mocktail">{{ fr.types.mocktail }}</option>
          </select>
        </div>

        <div class="md:col-span-2">
          <label for="tag" class="mb-1 block text-xs font-semibold uppercase tracking-wide text-[#786254]">
            {{ fr.recipes.filterTagLabel }}
          </label>
          <select
            id="tag"
            name="tag"
            [(ngModel)]="filter.tag"
            (ngModelChange)="emitFilter()"
            class="w-full rounded-xl border border-[#d6c7b4] bg-white px-3 py-2 text-sm text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
          >
            <option value="">{{ fr.recipes.allTags }}</option>
            @for (tag of availableTags; track tag) {
              <option [value]="tag">{{ tag }}</option>
            }
          </select>
        </div>

        <div class="md:col-span-2 flex items-center justify-between gap-2">
          <label class="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#4a3123]">
            <input
              name="onlyFavorites"
              type="checkbox"
              [(ngModel)]="filter.onlyFavorites"
              (ngModelChange)="emitFilter()"
              class="h-4 w-4 rounded border-[#d6c7b4] accent-[#c29243]"
            />
            <span>{{ fr.recipes.onlyFavorites }}</span>
          </label>

          <button
            type="button"
            (click)="onReset()"
            class="rounded-lg border border-[#e5dacb] px-2.5 py-1.5 text-xs font-medium text-[#786254] hover:bg-[#f3eadc] transition"
          >
            {{ fr.recipes.resetFilters }}
          </button>
        </div>
      </div>
    </form>
  `,
})
export class RecipeFilterBarComponent {
  readonly fr = FR;

  @Input() availableTags: string[] = [];
  @Output() filterChange = new EventEmitter<RecipeFilter>();

  filter: RecipeFilter = {
    search: '',
    type: 'all',
    tag: '',
    onlyFavorites: false,
  };

  emitFilter(): void {
    this.filterChange.emit({ ...this.filter });
  }

  onReset(): void {
    this.filter = {
      search: '',
      type: 'all',
      tag: '',
      onlyFavorites: false,
    };
    this.emitFilter();
  }
}
