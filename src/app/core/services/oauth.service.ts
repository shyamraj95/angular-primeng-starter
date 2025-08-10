import { Injectable, inject } from '@angular/core';
import { OAuthService, AuthConfig, NullValidationHandler } from 'angular-oauth2-oidc';
import { filter } from 'rxjs/operators';
import { AuthStore } from './auth.store';

@Injectable({ providedIn: 'root' })
export class AppOAuthService {
  private oauth = inject(OAuthService);
  private store = inject(AuthStore);

  constructor() {
    const config: AuthConfig = {
      issuer: '', // set your issuer URL (without /.well-known)
      clientId: 'angular-spa-client',
      redirectUri: window.location.origin + '/index.html',
      responseType: 'code',
      scope: 'openid profile email offline_access api.read',
      usePkce: true,
      strictDiscoveryDocumentValidation: false,
    };

    this.oauth.configure(config);
    this.oauth.tokenValidationHandler = new NullValidationHandler();
    this.oauth.setupAutomaticSilentRefresh();

    this.oauth.loadDiscoveryDocumentAndTryLogin().then(() => {
      if (this.oauth.hasValidAccessToken()) this.syncToStore();
    });

    this.oauth.events.pipe(filter(e => !!e)).subscribe(() => this.syncToStore());
  }

  initLogin() { this.oauth.initCodeFlow(); }
  async loadDiscoveryAndTryLogin() { return this.oauth.loadDiscoveryDocumentAndTryLogin(); }
  getAccessToken(): string | null { return this.oauth.getAccessToken() || null; }
  hasValidToken(): boolean { return this.oauth.hasValidAccessToken(); }

  async refreshTokenIfNeeded(): Promise<void> {
    try {
      await this.oauth.refreshToken();
      this.syncToStore();
    } catch (err) {
      console.warn('refresh token failed', err);
      throw err;
    }
  }

  async logout() {
    try { await this.oauth.logOut(); } catch {}
    this.store.clear();
  }

  private syncToStore() {
    const access = this.getAccessToken();
    const claims = this.oauth.getIdentityClaims() as any;
    const userId = claims?.sub ?? null;
    this.store.setTokenFromOAuth(access, userId, claims);
  }
}
