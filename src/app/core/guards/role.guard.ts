import { CanActivateFn, inject } from '@angular/router';
import { AppOAuthService } from '../services/oauth.service';

export const roleGuard = (requiredRoles: string[]): CanActivateFn => {
  return () => {
    const oauth = inject(AppOAuthService);
    const claims: any = (oauth as any).oauth?.getIdentityClaims?.() || {};
    const roles = claims.roles || claims.authorities || claims.realm_access?.roles || [];
    return requiredRoles.some(r => roles.includes(r));
  };
};
