import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable, catchError, map, tap, throwError } from 'rxjs';
import { Rating } from '../../models';
import { FR } from '../i18n/fr';
import { ToastService } from './toast.service';

@Injectable({
  providedIn: 'root',
})
export class RatingService {
  private readonly apiUrl = '/api/ratings';
  private readonly ratingsSubject = new BehaviorSubject<Rating[]>([]);

  readonly ratings$ = this.ratingsSubject.asObservable();
  readonly ratings = signal<Rating[]>([]);

  constructor(
    private http: HttpClient,
    private toastService: ToastService
  ) {}

  loadAll(): Observable<Rating[]> {
    return this.http.get<Rating[]>(this.apiUrl).pipe(
      tap((list) => this.syncStore(list)),
      catchError((err) => throwError(() => err))
    );
  }

  getByRecipeId(recipeId: string): Observable<Rating[]> {
    return this.http.get<Rating[]>(`${this.apiUrl}?recipeId=${encodeURIComponent(recipeId)}`).pipe(
      map((list) => list.sort((a, b) => b.date.localeCompare(a.date))),
      catchError((err) => throwError(() => err))
    );
  }

  create(ratingData: Omit<Rating, 'id' | 'date'>): Observable<Rating> {
    const payload: Rating = {
      ...ratingData,
      id: `r-${Date.now()}`,
      date: new Date().toISOString(),
    };
    return this.http.post<Rating>(this.apiUrl, payload).pipe(
      tap((created) => {
        this.syncStore([created, ...this.ratings()]);
        this.toastService.success(FR.ratings.addedSuccess);
      }),
      catchError((err) => throwError(() => err))
    );
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.syncStore(this.ratings().filter((r) => r.id !== id));
        this.toastService.success(FR.ratings.deletedSuccess);
      }),
      catchError((err) => throwError(() => err))
    );
  }

  getAverageForRecipe(recipeId: string, list: Rating[] = this.ratings()): number {
    const matching = list.filter((r) => r.recipeId === recipeId);
    if (matching.length === 0) {
      return 0;
    }
    const sum = matching.reduce((acc, r) => acc + r.score, 0);
    return Math.round((sum / matching.length) * 10) / 10;
  }

  private syncStore(list: Rating[]): void {
    this.ratings.set(list);
    this.ratingsSubject.next(list);
  }
}
