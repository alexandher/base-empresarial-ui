import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { delay, of, throwError } from 'rxjs';

import { environment } from '../../../environments/environment';
import { TokenStorageService } from '../services/token-storage.service';
import { isJwtExpired } from '../utils/jwt';

const MOCK_USER = 'admin';
const MOCK_PASSWORD = 'Admin123!';

function base64UrlEncode(input: string): string {
  const base64 = btoa(input);
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function createFakeJwt(expiresInSeconds = 60 * 60): string {
  const header = base64UrlEncode(JSON.stringify({ alg: 'none', typ: 'JWT' }));
  const exp = Math.floor(Date.now() / 1000) + expiresInSeconds;
  const payload = base64UrlEncode(JSON.stringify({ sub: MOCK_USER, exp, roles: ['admin'] }));
  return `${header}.${payload}.`;
}

function getPathname(url: string): string {
  try {
    return new URL(url, globalThis.location?.origin ?? 'http://localhost').pathname;
  } catch {
    return url;
  }
}

export const mockBackendInterceptor: HttpInterceptorFn = (req, next) => {
  if (!environment.useMockApi) return next(req);

  const router = inject(Router);
  const tokenStorage = inject(TokenStorageService);

  const pathname = getPathname(req.url);

  // Simulate a small network delay so UI loading states are visible.
  const netDelayMs = 350;

  if (req.method === 'POST' && pathname.endsWith('/auth/login')) {
    const body = (req.body ?? {}) as { username?: string; password?: string };
    const ok = body.username === MOCK_USER && body.password === MOCK_PASSWORD;

    if (!ok) {
      return throwError(
        () =>
          new HttpErrorResponse({
            status: 401,
            statusText: 'Unauthorized',
            url: req.url,
            error: { message: 'Invalid credentials' }
          })
      ).pipe(delay(netDelayMs));
    }

    const accessToken = createFakeJwt();
    return of(new HttpResponse({ status: 200, body: { accessToken } })).pipe(delay(netDelayMs));
  }

  if (req.method === 'GET' && pathname.endsWith('/health')) {
    // If the request includes Authorization, validate it (optional).
    const authHeader = req.headers.get('Authorization') ?? '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice('Bearer '.length) : null;
    if (token && isJwtExpired(token)) {
      tokenStorage.clear();
      router.navigate(['/auth/login']);
      return throwError(
        () =>
          new HttpErrorResponse({
            status: 401,
            statusText: 'Unauthorized',
            url: req.url,
            error: { message: 'Token expired' }
          })
      ).pipe(delay(netDelayMs));
    }

    return of(
      new HttpResponse({
        status: 200,
        body: { status: 'OK', time: new Date().toISOString() }
      })
    ).pipe(delay(netDelayMs));
  }

  return next(req);
};
