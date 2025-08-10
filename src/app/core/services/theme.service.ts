import { Injectable, signal, computed, effect, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export type ThemeSettings = {
  primary: string;
  primaryContrast: string;
  sidebarCollapsed: boolean;
  density: number;
  sidebarWidth: string;
};

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private http = inject(HttpClient);
  private _settings = signal<ThemeSettings>({
    primary: '#0b5fff',
    primaryContrast: '#ffffff',
    sidebarCollapsed: false,
    density: 0,
    sidebarWidth: '280px'
  });

  readonly settings = computed(() => this._settings());
  readonly cssVars = computed(() => ({
    '--app-primary': this._settings().primary,
    '--app-primary-contrast': this._settings().primaryContrast,
    '--sidebar-width': this._settings().sidebarWidth,
    '--sidebar-collapsed-width': '72px',
    '--density': String(this._settings().density),
  }));

  constructor() { effect(() => this.apply()); }

  set(partial: Partial<ThemeSettings>) {
    this._settings.update(curr => ({ ...curr, ...partial }));
  }

  apply() {
    const map = this.cssVars();
    const root = document.documentElement;
    Object.entries(map).forEach(([k, v]) => root.style.setProperty(k, String(v)));
    if (this._settings().sidebarCollapsed) document.documentElement.classList.add('sidebar-collapsed');
    else document.documentElement.classList.remove('sidebar-collapsed');
  }

  async loadForUser(userId: string) {
    try {
      const settings = await this.http.get<Partial<ThemeSettings>>(`/api/users/${userId}/settings`).toPromise();
      if (settings) this._settings.set({ ...this._settings(), ...(settings as any) });
    } catch (e) {
      console.warn('Failed to load user settings', e);
    }
  }

  async saveForUser(userId: string) {
    const payload = this._settings();
    await this.http.post(`/api/users/${userId}/settings`, payload).toPromise();
  }
}
