import { Injectable, inject } from '@angular/core';
import { HttpInterceptor, HttpHandler, HttpRequest, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, from } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { AppOAuthService } from '../services/oauth.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  private oauth = inject(AppOAuthService);

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((err: HttpErrorResponse) => {
        if (err.status === 401 && !req.headers.has('x-retried')) {
          return from(this.oauth.refreshTokenIfNeeded()).pipe(
            switchMap(() => {
              const token = this.oauth.getAccessToken();
              const cloned = req.clone({
                setHeaders: {
                  'x-retried': '1',
                  Authorization: token ? `DPoP ${token}` : ''
                }
              });
              return next.handle(cloned);
            }),
            catchError(innerErr => {
              this.oauth.logout().catch(() => {});
              return throwError(() => innerErr);
            })
          );
        }
        return throwError(() => err);
      })
    );
  }
}
