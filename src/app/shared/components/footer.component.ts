import { Component } from '@angular/core';
import { FR } from '../../core/i18n/fr';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="mt-16 border-t border-[#e5dacb] bg-[#f5efe6] py-6 text-center text-xs text-[#786254]">
      <div class="mx-auto max-w-6xl px-4">
        <p class="font-medium text-[#4a3123]">{{ fr.app.copyright }}</p>
        <p class="mt-1">{{ fr.app.tagline }}</p>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly fr = FR;
}
