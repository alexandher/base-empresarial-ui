import { HttpInterceptorFn } from '@angular/common/http';

import { environment } from '../../../environments/environment';

function isAbsoluteUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

function joinUrl(baseUrl: string, path: string): string {
  const base = baseUrl.replace(/\/+$/, '');
  const p = path.replace(/^\/+/, '');
  return `${base}/${p}`;
}

export const apiBaseUrlInterceptor: HttpInterceptorFn = (req, next) => {
  if (isAbsoluteUrl(req.url) || !environment.apiBaseUrl) return next(req);
  return next(req.clone({ url: joinUrl(environment.apiBaseUrl, req.url) }));
};
