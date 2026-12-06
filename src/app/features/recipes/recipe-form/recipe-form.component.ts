import { Component, OnInit, signal } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CanComponentDeactivate } from '../../../core/guards/unsaved-changes.guard';
import { FR } from '../../../core/i18n/fr';
import { RatioService } from '../../../core/services/ratio.service';
import { RecipeService } from '../../../core/services/recipe.service';
import { ToastService } from '../../../core/services/toast.service';
import { Ingredient, RecipeType } from '../../../models';
import { IngredientFormRowComponent } from '../ingredient-form-row/ingredient-form-row.component';
import {
  forbiddenWordsValidator,
  noAlcoholValidator,
  positiveQuantityValidator,
  ratioRangeValidator,
  uniqueRecipeNameValidator,
} from '../validators/recipe.validators';

@Component({
  selector: 'app-recipe-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, IngredientFormRowComponent],
  template: `
    <section class="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div class="mb-6 flex items-center justify-between">
        <h1 class="text-2xl font-bold text-[#2c1e16] sm:text-3xl">
          {{ isEditMode() ? fr.forms.editTitle : fr.forms.createTitle }}
        </h1>
        <a
          routerLink="/recipes"
          class="rounded-xl border border-[#d6c7b4] px-3.5 py-2 text-xs font-semibold text-[#4a3123] hover:bg-[#f3eadc] transition"
        >
          {{ fr.forms.cancel }}
        </a>
      </div>

      <form
        [formGroup]="form"
        (ngSubmit)="onSubmit()"
        class="space-y-6 rounded-3xl border border-[#e5dacb] bg-[#fffdf9] p-6 shadow-sm sm:p-8"
      >
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label for="name" class="mb-1 block text-xs font-semibold text-[#6b4d37]">
              {{ fr.forms.nameLabel }}
            </label>
            <input
              id="name"
              type="text"
              formControlName="name"
              [placeholder]="fr.forms.namePlaceholder"
              class="w-full rounded-xl border border-[#d6c7b4] bg-white px-3.5 py-2 text-sm text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
            />
            @if (form.get('name')?.touched && form.get('name')?.hasError('required')) {
              <p class="mt-1 text-xs text-red-600">{{ fr.forms.errors.required }}</p>
            }
            @if (form.get('name')?.touched && form.get('name')?.hasError('minlength')) {
              <p class="mt-1 text-xs text-red-600">{{ fr.forms.errors.minLength }}</p>
            }
            @if (form.get('name')?.hasError('forbiddenWords')) {
              <p class="mt-1 text-xs text-red-600">{{ fr.forms.errors.forbiddenWords }}</p>
            }
            @if (form.get('name')?.hasError('uniqueName')) {
              <p class="mt-1 text-xs text-red-600">{{ fr.forms.errors.uniqueName }}</p>
            }
          </div>

          <div>
            <label for="type" class="mb-1 block text-xs font-semibold text-[#6b4d37]">
              {{ fr.forms.typeLabel }}
            </label>
            <select
              id="type"
              formControlName="type"
              class="w-full rounded-xl border border-[#d6c7b4] bg-white px-3.5 py-2 text-sm text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
            >
              <option value="coffee">{{ fr.types.coffee }}</option>
              <option value="mocktail">{{ fr.types.mocktail }}</option>
            </select>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label for="method" class="mb-1 block text-xs font-semibold text-[#6b4d37]">
              {{ fr.forms.methodLabel }}
            </label>
            <input
              id="method"
              type="text"
              formControlName="method"
              [placeholder]="fr.forms.methodPlaceholder"
              class="w-full rounded-xl border border-[#d6c7b4] bg-white px-3.5 py-2 text-sm text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
            />
            @if (form.get('method')?.touched && form.get('method')?.invalid) {
              <p class="mt-1 text-xs text-red-600">{{ fr.forms.errors.required }}</p>
            }
          </div>

          <div>
            <label for="imageUrl" class="mb-1 block text-xs font-semibold text-[#6b4d37]">
              {{ fr.forms.imageUrlLabel }}
            </label>
            <input
              id="imageUrl"
              type="url"
              formControlName="imageUrl"
              [placeholder]="fr.forms.imageUrlPlaceholder"
              class="w-full rounded-xl border border-[#d6c7b4] bg-white px-3.5 py-2 text-sm text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label for="description" class="mb-1 block text-xs font-semibold text-[#6b4d37]">
            {{ fr.forms.descriptionLabel }}
          </label>
          <textarea
            id="description"
            rows="3"
            formControlName="description"
            [placeholder]="fr.forms.descriptionPlaceholder"
            class="w-full rounded-xl border border-[#d6c7b4] bg-white px-3.5 py-2 text-sm text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
          ></textarea>
          @if (form.get('description')?.touched && form.get('description')?.invalid) {
            <p class="mt-1 text-xs text-red-600">{{ fr.forms.errors.minLength }}</p>
          }
        </div>

        <div formGroupName="metrics" class="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div>
            <label for="yieldAmount" class="mb-1 block text-xs font-semibold text-[#6b4d37]">
              {{ fr.forms.yieldAmountLabel }}
            </label>
            <input
              id="yieldAmount"
              type="number"
              formControlName="yieldAmount"
              class="w-full rounded-xl border border-[#d6c7b4] bg-white px-3 py-2 text-sm text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
            />
            @if (form.get('metrics.yieldAmount')?.touched && form.get('metrics.yieldAmount')?.hasError('positiveQuantity')) {
              <p class="mt-1 text-xs text-red-600">{{ fr.forms.errors.positiveQuantity }}</p>
            }
          </div>

          <div>
            <label for="yieldUnit" class="mb-1 block text-xs font-semibold text-[#6b4d37]">
              {{ fr.forms.yieldUnitLabel }}
            </label>
            <select
              id="yieldUnit"
              formControlName="yieldUnit"
              class="w-full rounded-xl border border-[#d6c7b4] bg-white px-3 py-2 text-sm text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
            >
              <option value="ml">ml</option>
              <option value="g">g</option>
              <option value="oz">oz</option>
            </select>
          </div>

          <div>
            <label for="difficulty" class="mb-1 block text-xs font-semibold text-[#6b4d37]">
              {{ fr.forms.difficultyLabel }}
            </label>
            <input
              id="difficulty"
              type="number"
              min="1"
              max="5"
              formControlName="difficulty"
              class="w-full rounded-xl border border-[#d6c7b4] bg-white px-3 py-2 text-sm text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
            />
          </div>

          <div>
            <label for="prepTimeMin" class="mb-1 block text-xs font-semibold text-[#6b4d37]">
              {{ fr.forms.prepTimeLabel }}
            </label>
            <input
              id="prepTimeMin"
              type="number"
              min="1"
              formControlName="prepTimeMin"
              class="w-full rounded-xl border border-[#d6c7b4] bg-white px-3 py-2 text-sm text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label for="tagsInput" class="mb-1 block text-xs font-semibold text-[#6b4d37]">
            {{ fr.forms.tagsLabel }}
          </label>
          <input
            id="tagsInput"
            type="text"
            formControlName="tagsInput"
            [placeholder]="fr.forms.tagsPlaceholder"
            class="w-full rounded-xl border border-[#d6c7b4] bg-white px-3.5 py-2 text-sm text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
          />
        </div>

        <div>
          <div class="mb-3 flex items-center justify-between">
            <h2 class="text-base font-bold text-[#2c1e16]">{{ fr.forms.ingredientsSection }}</h2>
            <button
              type="button"
              (click)="addIngredient()"
              class="rounded-xl border border-[#c29243] px-3 py-1.5 text-xs font-semibold text-[#8a6321] hover:bg-[#fef9ec] transition"
            >
              + {{ fr.forms.addIngredient }}
            </button>
          </div>

          <div class="space-y-2.5">
            @for (group of ingredientControls; track $index; let idx = $index) {
              <app-ingredient-form-row
                [ingredientGroup]="group"
                [canRemove]="ingredientsArray.length > 1"
                (remove)="removeIngredient(idx)"
              />
            }
          </div>

          @if (form.hasError('ratioRange')) {
            <p class="mt-2 rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
              {{ fr.forms.errors.ratioRange }}
            </p>
          }
        </div>

        <div class="flex items-center justify-end gap-3 border-t border-[#efe6d8] pt-5">
          <a
            routerLink="/recipes"
            class="rounded-xl border border-[#d6c7b4] px-4 py-2.5 text-sm font-semibold text-[#4a3123] hover:bg-[#f3eadc] transition"
          >
            {{ fr.forms.cancel }}
          </a>
          <button
            type="submit"
            [disabled]="form.invalid || form.pending"
            class="rounded-xl bg-[#4a3123] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#352218] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {{ fr.forms.save }}
          </button>
        </div>
      </form>
    </section>
  `,
})
export class RecipeFormComponent implements OnInit, CanComponentDeactivate {
  readonly fr = FR;
  readonly isEditMode = signal(false);

  private editingId: string | undefined;
  private savedSuccessfully = false;
  readonly form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private recipeService: RecipeService,
    private ratioService: RatioService,
    private toastService: ToastService
  ) {
    this.form = this.fb.group(
      {
        name: [
          '',
          [Validators.required, Validators.minLength(3), forbiddenWordsValidator()],
          [uniqueRecipeNameValidator(this.recipeService, () => this.editingId)],
        ],
        type: ['coffee' as RecipeType, Validators.required],
        method: ['', [Validators.required, Validators.minLength(3)]],
        description: ['', [Validators.required, Validators.minLength(3)]],
        imageUrl: [
          'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
        ],
        metrics: this.fb.group({
          yieldAmount: [250, [Validators.required, positiveQuantityValidator()]],
          yieldUnit: ['ml', Validators.required],
          difficulty: [2, [Validators.required, Validators.min(1), Validators.max(5)]],
          prepTimeMin: [5, [Validators.required, positiveQuantityValidator()]],
        }),
        tagsInput: [''],
        ingredients: this.fb.array([this.createIngredientGroup()]),
      },
      { validators: [ratioRangeValidator(this.ratioService)] }
    );
  }

  get ingredientsArray(): FormArray {
    return this.form.get('ingredients') as FormArray;
  }

  get ingredientControls(): FormGroup[] {
    return this.ingredientsArray.controls as FormGroup[];
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editingId = id;
      this.isEditMode.set(true);
      this.recipeService.getById(id).subscribe({
        next: (recipe) => {
          this.form.patchValue({
            name: recipe.name,
            type: recipe.type,
            method: recipe.method,
            description: recipe.description,
            imageUrl: recipe.imageUrl,
            metrics: {
              yieldAmount: recipe.yieldAmount,
              yieldUnit: recipe.yieldUnit,
              difficulty: recipe.difficulty,
              prepTimeMin: recipe.prepTimeMin,
            },
            tagsInput: recipe.tags.join(', '),
          });
          this.ingredientsArray.clear();
          for (const ing of recipe.ingredients) {
            this.ingredientsArray.push(this.createIngredientGroup(ing));
          }
          this.form.markAsPristine();
        },
        error: () => this.router.navigate(['/recipes']),
      });
    }
  }

  hasUnsavedChanges(): boolean {
    return this.form.dirty && !this.savedSuccessfully;
  }

  addIngredient(): void {
    this.ingredientsArray.push(this.createIngredientGroup());
    this.form.markAsDirty();
  }

  removeIngredient(index: number): void {
    if (this.ingredientsArray.length > 1) {
      this.ingredientsArray.removeAt(index);
      this.form.markAsDirty();
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.value;
    const tags = String(raw.tagsInput ?? '')
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const payload = {
      name: String(raw.name).trim(),
      type: raw.type as RecipeType,
      method: String(raw.method).trim(),
      description: String(raw.description).trim(),
      imageUrl:
        String(raw.imageUrl ?? '').trim() ||
        'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
      yieldAmount: Number(raw.metrics.yieldAmount),
      yieldUnit: raw.metrics.yieldUnit as 'ml' | 'g' | 'oz',
      difficulty: Number(raw.metrics.difficulty) as 1 | 2 | 3 | 4 | 5,
      prepTimeMin: Number(raw.metrics.prepTimeMin),
      tags,
      ingredients: (raw.ingredients as Ingredient[]).map((ing, idx) => ({
        id: ing.id || `ing-${Date.now()}-${idx}`,
        name: String(ing.name).trim(),
        quantity: Number(ing.quantity),
        unit: ing.unit,
      })),
      favorite: false,
    };

    if (this.editingId) {
      this.recipeService.update(this.editingId, payload).subscribe({
        next: (updated) => {
          this.savedSuccessfully = true;
          this.toastService.success(FR.recipes.updatedSuccess);
          this.router.navigate(['/recipes', updated.id]);
        },
        error: () => {},
      });
    } else {
      this.recipeService.create(payload).subscribe({
        next: (created) => {
          this.savedSuccessfully = true;
          this.router.navigate(['/recipes', created.id]);
        },
        error: () => {},
      });
    }
  }

  private createIngredientGroup(ing?: Ingredient): FormGroup {
    return this.fb.group({
      id: [ing?.id ?? `ing-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`],
      name: [ing?.name ?? '', [Validators.required, noAlcoholValidator()]],
      quantity: [ing?.quantity ?? 10, [Validators.required, positiveQuantityValidator()]],
      unit: [ing?.unit ?? 'ml', Validators.required],
    });
  }
}
