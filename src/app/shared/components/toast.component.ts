import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { ToastService, ToastType } from '../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [NgClass],
  template: `
    <div class="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      @for (toast of toastService.toasts(); track toast.id) {
        <div
          class="pointer-events-auto flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg transition-all"
          [ngClass]="getClasses(toast.type)"
        >
          <span>{{ toast.message }}</span>
          <button
            type="button"
            (click)="toastService.dismiss(toast.id)"
            class="text-xs opacity-70 hover:opacity-100"
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>
      }
    </div>
  `,
})
export class ToastComponent {
  constructor(public toastService: ToastService) {}

  getClasses(type: ToastType): string {
    switch (type) {
      case 'success':
        return 'border-[#2f7d5b]/30 bg-[#ecfdf5] text-[#1f5c41]';
      case 'error':
        return 'border-red-300 bg-red-50 text-red-900';
      case 'warning':
        return 'border-[#c29243]/40 bg-[#fef9ec] text-[#7c5616]';
      default:
        return 'border-[#d6c7b4] bg-[#fffdf9] text-[#2c1e16]';
    }
  }
}
