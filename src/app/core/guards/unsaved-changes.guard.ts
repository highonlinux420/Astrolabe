import { CanDeactivateFn } from '@angular/router';
import { FR } from '../i18n/fr';

export interface CanComponentDeactivate {
  hasUnsavedChanges: () => boolean;
}

export const unsavedChangesGuard: CanDeactivateFn<CanComponentDeactivate> = (component) => {
  if (component.hasUnsavedChanges()) {
    return window.confirm(FR.forms.unsavedConfirm);
  }
  return true;
};
