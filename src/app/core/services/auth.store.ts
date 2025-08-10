import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private _token = signal<string | null>(null);
  private _userId = signal<string | null>(null);
  private _claims = signal<any | null>(null);

  readonly token = computed(() => this._token());
  readonly userId = computed(() => this._userId());
  readonly claims = computed(() => this._claims());
  readonly isLoggedIn = computed(() => !!this._token());

  setTokenFromOAuth(token: string | null, userId: string | null, claims?: any) {
    this._token.set(token);
    this._userId.set(userId);
    this._claims.set(claims || null);
    if (userId) localStorage.setItem('userId', userId);
    else localStorage.removeItem('userId');
  }

  clear() {
    this._token.set(null);
    this._userId.set(null);
    this._claims.set(null);
    localStorage.removeItem('userId');
  }

  tokenSync() {
    return this._token();
  }
}
