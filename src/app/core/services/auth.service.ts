import { Injectable, computed, signal } from '@angular/core';
import { User, UserRole } from '../../models';
import { FR } from '../i18n/fr';
import { ToastService } from './toast.service';

const STORAGE_KEY = 'astrolabe_user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  readonly currentUser = signal<User | null>(this.loadStoredUser());
  readonly isAuthenticated = computed(() => this.currentUser() !== null);
  readonly isAdmin = computed(() => this.currentUser()?.role === 'admin');
  readonly role = computed<UserRole>(() => this.currentUser()?.role ?? 'visitor');

  constructor(private toastService: ToastService) {}

  login(username: string, role: UserRole): void {
    const cleanName = username.trim() || (role === 'admin' ? FR.nav.roleAdmin : FR.nav.roleVisitor);
    const user: User = {
      username: cleanName.toLowerCase().replace(/\s+/g, '-'),
      displayName: cleanName,
      role,
    };
    this.currentUser.set(user);
    this.saveUser(user);
    this.toastService.success(`${FR.auth.welcomeToast} ${user.displayName}`);
  }

  logout(): void {
    this.currentUser.set(null);
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
    }
    this.toastService.info(FR.auth.logoutToast);
  }

  private loadStoredUser(): User | null {
    if (typeof localStorage === 'undefined') {
      return null;
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw) as User;
      }
    } catch {
      return null;
    }
    return {
      username: 'barista-lab',
      displayName: 'Barista Labo',
      role: 'admin',
    };
  }

  private saveUser(user: User): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    }
  }
}
