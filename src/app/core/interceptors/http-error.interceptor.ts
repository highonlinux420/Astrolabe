import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, finalize, throwError } from 'rxjs';
import { FR } from '../i18n/fr';
import { LoadingService } from '../services/loading.service';
import { ToastService } from '../services/toast.service';

export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const loadingService = inject(LoadingService);
  const toastService = inject(ToastService);

  loadingService.start();

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let message: string = FR.http.unknownError;
      if (error.status === 0) {
        message = FR.http.networkError;
      } else if (error.status === 404) {
        message = FR.http.notFoundError;
      } else if (error.status >= 500) {
        message = FR.http.serverError;
      }
      toastService.error(message);
      return throwError(() => error);
    }),
    finalize(() => loadingService.stop())
  );
};
