import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FR } from '../../core/i18n/fr';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="mx-auto flex max-w-lg flex-col items-center justify-center py-20 text-center px-4">
      <p class="text-6xl font-bold text-[#c29243]">{{ fr.notFound.code }}</p>
      <h1 class="mt-4 text-2xl font-bold text-[#2c1e16]">{{ fr.notFound.title }}</h1>
      <p class="mt-2 text-sm text-[#786254]">{{ fr.notFound.description }}</p>
      <a
        routerLink="/recipes"
        class="mt-6 rounded-xl bg-[#4a3123] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#352218] transition"
      >
        {{ fr.notFound.backHome }}
      </a>
    </section>
  `,
})
export class NotFoundComponent {
  readonly fr = FR;
}
