import { Directive, Input, TemplateRef, ViewContainerRef, effect } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { UserRole } from '../../models';

@Directive({
  selector: '[appIfRole]',
  standalone: true,
})
export class IfRoleDirective {
  private requiredRole: UserRole = 'admin';
  private hasView = false;

  @Input()
  set appIfRole(role: UserRole) {
    this.requiredRole = role;
    this.updateView();
  }

  constructor(
    private templateRef: TemplateRef<unknown>,
    private viewContainer: ViewContainerRef,
    private authService: AuthService
  ) {
    effect(() => {
      this.authService.role();
      this.updateView();
    });
  }

  private updateView(): void {
    const matches = this.authService.role() === this.requiredRole;
    if (matches && !this.hasView) {
      this.viewContainer.createEmbeddedView(this.templateRef);
      this.hasView = true;
    } else if (!matches && this.hasView) {
      this.viewContainer.clear();
      this.hasView = false;
    }
  }
}
