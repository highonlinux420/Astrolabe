import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable, catchError, map, tap, throwError } from 'rxjs';
import { Recipe } from '../../models';
import { FR } from '../i18n/fr';
import { ToastService } from './toast.service';

@Injectable({
  providedIn: 'root',
})
export class RecipeService {
  private readonly apiUrl = '/api/recipes';
  private readonly recipesSubject = new BehaviorSubject<Recipe[]>([]);

  readonly recipes$ = this.recipesSubject.asObservable();
  readonly recipes = signal<Recipe[]>([]);

  constructor(
    private http: HttpClient,
    private toastService: ToastService
  ) {}

  loadAll(): Observable<Recipe[]> {
    return this.http.get<Recipe[]>(this.apiUrl).pipe(
      tap((list) => this.syncStore(list)),
      catchError((err) => {
        this.toastService.error(FR.recipes.errorLoad);
        return throwError(() => err);
      })
    );
  }

  getById(id: string): Observable<Recipe> {
    return this.http.get<Recipe>(`${this.apiUrl}/${id}`).pipe(
      catchError((err) => {
        return throwError(() => err);
      })
    );
  }

  create(recipeData: Omit<Recipe, 'id' | 'createdAt'>): Observable<Recipe> {
    const payload: Recipe = {
      ...recipeData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    return this.http.post<Recipe>(this.apiUrl, payload).pipe(
      tap((created) => {
        this.syncStore([created, ...this.recipes()]);
        this.toastService.success(FR.recipes.createdSuccess);
      }),
      catchError((err) => throwError(() => err))
    );
  }

  update(id: string, recipeData: Partial<Recipe>): Observable<Recipe> {
    return this.http.patch<Recipe>(`${this.apiUrl}/${id}`, recipeData).pipe(
      tap((updated) => {
        this.syncStore(this.recipes().map((r) => (r.id === id ? updated : r)));
      }),
      catchError((err) => throwError(() => err))
    );
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.syncStore(this.recipes().filter((r) => r.id !== id));
        this.toastService.success(FR.recipes.deletedSuccess);
      }),
      catchError((err) => throwError(() => err))
    );
  }

  isNameTaken(name: string, excludeId?: string): Observable<boolean> {
    const normalized = name.trim().toLowerCase();
    return this.http.get<Recipe[]>(this.apiUrl).pipe(
      map((list) =>
        list.some(
          (r) => r.name.trim().toLowerCase() === normalized && (!excludeId || r.id !== excludeId)
        )
      ),
      catchError(() => [false])
    );
  }

  private syncStore(list: Recipe[]): void {
    this.recipes.set(list);
    this.recipesSubject.next(list);
  }
}
