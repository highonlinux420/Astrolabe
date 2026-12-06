import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { FR } from '../i18n/fr';
import { AuthService } from '../services/auth.service';
import { ToastService } from '../services/toast.service';

export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const toastService = inject(ToastService);

  if (authService.isAdmin()) {
    return true;
  }

  toastService.warning(FR.auth.adminRequiredToast);
  return router.createUrlTree(['/login']);
};
