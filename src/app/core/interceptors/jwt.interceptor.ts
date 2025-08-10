import { Injectable, inject } from '@angular/core';
import { HttpInterceptor, HttpHandler, HttpRequest, HttpEvent } from '@angular/common/http';
import { Observable, from } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { AppOAuthService } from '../services/oauth.service';
import { DpopService } from '../services/dpop.service';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  private oauth = inject(AppOAuthService);
  private dpop = inject(DpopService);

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return from(this.addAuthHeaders(req)).pipe(mergeMap((r: HttpRequest<any>) => next.handle(r)));
  }

  private async addAuthHeaders(req: HttpRequest<any>) {
    const token = this.oauth.getAccessToken();
    let headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `DPoP ${token}`;
      try {
        const proof = await this.dpop.createDpopProof(req.method, req.urlWithParams);
        headers['DPoP'] = proof;
      } catch (err) {
        console.warn('DPoP proof generation failed', err);
      }
    }
    if (Object.keys(headers).length === 0) return req;
    return req.clone({ setHeaders: headers });
  }
}
