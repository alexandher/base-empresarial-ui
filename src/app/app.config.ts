import { ApplicationConfig } from '@angular/core';
import { provideRouter, withViewTransitions } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { MessageService } from 'primeng/api';

import { environment } from '../environments/environment';
import { routes } from './app.routes';
import { apiBaseUrlInterceptor } from './core/http/api-base-url.interceptor';
import { authInterceptor } from './core/http/auth.interceptor';
import { authErrorInterceptor } from './core/http/auth-error.interceptor';
import { mockBackendInterceptor } from './core/http/mock-backend.interceptor';

const httpInterceptors = environment.useMockApi
  ? [mockBackendInterceptor, apiBaseUrlInterceptor, authInterceptor, authErrorInterceptor]
  : [apiBaseUrlInterceptor, authInterceptor, authErrorInterceptor];

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withViewTransitions()),
    provideAnimations(),
    provideHttpClient(withInterceptors(httpInterceptors)),
    MessageService
  ]
};
