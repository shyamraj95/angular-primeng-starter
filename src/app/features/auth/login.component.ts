import { Component, inject } from '@angular/core';
import { AppOAuthService } from '../../core/services/oauth.service';

@Component({
  selector: 'app-login',
  template: `
    <div style="padding:2rem">
      <h3>Login (Demo)</h3>
      <button pButton type="button" label="Login via OAuth (PKCE)" (click)="login()"></button>
    </div>
  `,
  standalone: true
})
export class LoginComponent {
  private oauth = inject(AppOAuthService);
  login(){ this.oauth.initLogin(); }
}
