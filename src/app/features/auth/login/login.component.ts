import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FR } from '../../../core/i18n/fr';
import { AuthService } from '../../../core/services/auth.service';
import { UserRole } from '../../../models';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="mx-auto max-w-md px-4 py-12">
      <div class="rounded-3xl border border-[#e5dacb] bg-[#fffdf9] p-6 shadow-sm sm:p-8">
        <h1 class="text-2xl font-bold text-[#2c1e16]">{{ fr.auth.title }}</h1>
        <p class="mt-1 text-sm text-[#786254]">{{ fr.auth.subtitle }}</p>

        @if (authService.currentUser(); as user) {
          <div class="mt-4 flex items-center justify-between rounded-xl bg-[#f5efe6] px-4 py-3 text-xs">
            <span class="text-[#4a3123]">
              {{ fr.auth.alreadyConnected }} <strong>{{ user.displayName }}</strong>
            </span>
            <button
              type="button"
              (click)="authService.logout()"
              class="font-semibold text-red-700 hover:underline"
            >
              {{ fr.nav.logout }}
            </button>
          </div>
        }

        <form #loginForm="ngForm" (ngSubmit)="onSubmit()" class="mt-6 space-y-4">
          <div>
            <label for="username" class="mb-1 block text-xs font-semibold text-[#6b4d37]">
              {{ fr.auth.usernameLabel }}
            </label>
            <input
              id="username"
              name="username"
              type="text"
              required
              minlength="2"
              [(ngModel)]="username"
              #usernameCtrl="ngModel"
              [placeholder]="fr.auth.usernamePlaceholder"
              class="w-full rounded-xl border border-[#d6c7b4] bg-white px-3.5 py-2.5 text-sm text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
            />
            @if (usernameCtrl.touched && usernameCtrl.invalid) {
              <p class="mt-1 text-xs text-red-600">{{ fr.forms.errors.required }}</p>
            }
          </div>

          <div>
            <label for="role" class="mb-1 block text-xs font-semibold text-[#6b4d37]">
              {{ fr.auth.roleLabel }}
            </label>
            <select
              id="role"
              name="role"
              [(ngModel)]="role"
              class="w-full rounded-xl border border-[#d6c7b4] bg-white px-3.5 py-2.5 text-sm text-[#2c1e16] focus:border-[#c29243] focus:outline-none"
            >
              <option value="admin">{{ fr.auth.adminOption }}</option>
              <option value="visitor">{{ fr.auth.visitorOption }}</option>
            </select>
          </div>

          <button
            type="submit"
            [disabled]="loginForm.invalid"
            class="w-full rounded-xl bg-[#4a3123] py-2.5 text-sm font-semibold text-white transition hover:bg-[#352218] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {{ fr.auth.submit }}
          </button>
        </form>

        <div class="mt-5 grid grid-cols-2 gap-2 border-t border-[#efe6d8] pt-4">
          <button
            type="button"
            (click)="quickLogin('Barista Labo', 'admin')"
            class="rounded-xl border border-[#c29243] py-2 text-xs font-semibold text-[#8a6321] hover:bg-[#fef9ec] transition"
          >
            {{ fr.auth.quickAdmin }}
          </button>
          <button
            type="button"
            (click)="quickLogin('Visiteur Curieux', 'visitor')"
            class="rounded-xl border border-[#d6c7b4] py-2 text-xs font-semibold text-[#4a3123] hover:bg-[#f3eadc] transition"
          >
            {{ fr.auth.quickVisitor }}
          </button>
        </div>
      </div>
    </section>
  `,
})
export class LoginComponent {
  readonly fr = FR;

  username = 'Barista Labo';
  role: UserRole = 'admin';

  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.authService.login(this.username, this.role);
    this.router.navigate(['/recipes']);
  }

  quickLogin(name: string, role: UserRole): void {
    this.authService.login(name, role);
    this.router.navigate(['/recipes']);
  }
}
