import { CanActivateFn, inject } from '@angular/router';
import { AppOAuthService } from '../services/oauth.service';

export const authGuard: CanActivateFn = () => {
  const oauth = inject(AppOAuthService);
  const valid = oauth.hasValidToken();
  if (!valid) oauth.initLogin();
  return valid;
};
