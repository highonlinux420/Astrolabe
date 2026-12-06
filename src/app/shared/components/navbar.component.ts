import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FR } from '../../core/i18n/fr';
import { AuthService } from '../../core/services/auth.service';
import { FavoritesService } from '../../core/services/favorites.service';
import { LoadingService } from '../../core/services/loading.service';
import { IfRoleDirective } from '../directives/if-role.directive';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, IfRoleDirective],
  template: `
    <header class="sticky top-0 z-40 border-b border-[#e5dacb] bg-[#fffdf9]/95 backdrop-blur">
      @if (loadingService.isLoading()) {
        <div class="h-0.5 w-full bg-[#e5dacb] overflow-hidden">
          <div class="h-full w-1/3 bg-[#c29243] animate-pulse"></div>
        </div>
      }
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a routerLink="/recipes" class="flex items-center gap-3 group">
          <svg
            class="h-9 w-9 text-[#c29243] transition-transform duration-300 group-hover:rotate-45"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle cx="32" cy="34" r="22" stroke="currentColor" stroke-width="2.5" />
            <circle cx="32" cy="34" r="15" stroke="#4a3123" stroke-width="1.5" stroke-dasharray="3 3" />
            <circle cx="32" cy="8" r="3.5" stroke="currentColor" stroke-width="2" />
            <line x1="32" y1="12" x2="32" y2="56" stroke="#4a3123" stroke-width="1.5" />
            <line x1="10" y1="34" x2="54" y2="34" stroke="#4a3123" stroke-width="1.5" />
            <polygon points="32,20 36,34 32,48 28,34" fill="currentColor" opacity="0.85" />
            <circle cx="32" cy="34" r="2.5" fill="#2c1e16" />
          </svg>
          <div>
            <span class="block text-lg font-bold tracking-tight text-[#2c1e16]">{{ fr.app.title }}</span>
            <span class="hidden text-xs text-[#786254] sm:block">{{ fr.app.subtitle }}</span>
          </div>
        </a>

        <nav class="flex items-center gap-2 sm:gap-4 text-sm font-medium">
          <a
            routerLink="/recipes"
            routerLinkActive="bg-[#f3eadc] text-[#2c1e16]"
            [routerLinkActiveOptions]="{ exact: true }"
            class="rounded-lg px-3 py-1.5 text-[#5c4638] hover:bg-[#f3eadc]/70 transition"
          >
            {{ fr.nav.recipes }}
          </a>

          <a
            *appIfRole="'admin'"
            routerLink="/recipes/new"
            routerLinkActive="bg-[#c29243] text-white"
            class="rounded-lg border border-[#c29243] px-3 py-1.5 text-[#8a6321] hover:bg-[#c29243] hover:text-white transition"
          >
            + {{ fr.nav.newRecipe }}
          </a>

          <a
            routerLink="/dashboard"
            routerLinkActive="bg-[#f3eadc] text-[#2c1e16]"
            class="rounded-lg px-3 py-1.5 text-[#5c4638] hover:bg-[#f3eadc]/70 transition"
          >
            {{ fr.nav.dashboard }}
          </a>

          <span
            class="inline-flex items-center gap-1 rounded-full bg-[#f3eadc] px-2.5 py-1 text-xs font-semibold text-[#6b4d37]"
            [title]="fr.nav.favorites"
          >
            <span>♥</span>
            <span>{{ favoritesService.favoriteCount() }}</span>
          </span>

          @if (authService.currentUser(); as user) {
            <div class="hidden md:flex items-center gap-2 border-l border-[#e5dacb] pl-3">
              <span class="text-xs text-[#786254]">
                {{ user.displayName }}
                <span class="ml-1 rounded bg-[#e5dacb] px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-[#4a3123]">
                  {{ user.role === 'admin' ? fr.nav.roleAdmin : fr.nav.roleVisitor }}
                </span>
              </span>
              <a
                routerLink="/login"
                class="rounded-lg px-2.5 py-1 text-xs text-[#5c4638] hover:bg-[#f3eadc] transition"
              >
                {{ fr.nav.login }}
              </a>
            </div>
          } @else {
            <a
              routerLink="/login"
              routerLinkActive="bg-[#f3eadc] text-[#2c1e16]"
              class="rounded-lg px-3 py-1.5 text-[#5c4638] hover:bg-[#f3eadc]/70 transition"
            >
              {{ fr.nav.login }}
            </a>
          }
        </nav>
      </div>
    </header>
  `,
})
export class NavbarComponent {
  readonly fr = FR;

  constructor(
    public authService: AuthService,
    public favoritesService: FavoritesService,
    public loadingService: LoadingService
  ) {}
}
