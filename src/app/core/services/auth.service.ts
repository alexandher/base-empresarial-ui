import { Injectable, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, of, tap } from 'rxjs';

import { AuthSession, LoginRequest, LoginResponse } from '../models/auth.models';
import { isJwtExpired } from '../utils/jwt';
import { TokenStorageService } from './token-storage.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly sessionSig = signal<AuthSession | null>(null);

  readonly session = computed(() => this.sessionSig());
  readonly isAuthenticated = computed(() => {
    const token = this.sessionSig()?.accessToken;
    return !!token && !isJwtExpired(token);
  });

  constructor(
    private readonly http: HttpClient,
    private readonly tokenStorage: TokenStorageService
  ) {
    const stored = this.tokenStorage.readSession();
    if (stored?.accessToken && !isJwtExpired(stored.accessToken)) {
      this.sessionSig.set(stored);
    } else {
      this.tokenStorage.clear();
    }
  }

  login(payload: LoginRequest) {
    return this.http.post<LoginResponse>('/auth/login', payload).pipe(
      map<LoginResponse, AuthSession>((res) => ({
        accessToken: res.accessToken,
        refreshToken: res.refreshToken,
      })),
      tap((session) => {
        this.sessionSig.set(session);
        this.tokenStorage.writeSession(session);
      })
    );
  }

  logout(): void {
    this.sessionSig.set(null);
    this.tokenStorage.clear();
  }

  // Handy when you want to probe auth in UI without hard-failing.
  tryLogin(payload: LoginRequest) {
    return this.login(payload).pipe(
      map(() => true),
      catchError(() => of(false))
    );
  }
}

