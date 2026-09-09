import { DOCUMENT } from '@angular/common';
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { environment } from '../../../environments/environment';

export const csrfInterceptor: HttpInterceptorFn = (request, next) => {
  const document = inject(DOCUMENT);
  let updated = request;
  if (request.url.startsWith(environment.apiBaseUrl)) {
    updated = updated.clone({ withCredentials: true });
    if (!['GET', 'HEAD', 'OPTIONS'].includes(request.method)) {
      const cookie = document.cookie.split('; ').find(item => item.startsWith('XSRF-TOKEN='));
      const storedToken = sessionStorage.getItem('second_chance_csrf_token');
      const token = storedToken && storedToken !== 'undefined'
        ? storedToken
        : (cookie ? decodeURIComponent(cookie.split('=').slice(1).join('=')) : '');
      if (token) updated = updated.clone({ setHeaders: { 'X-CSRF-Token': token } });
    }
  }
  return next(updated);
};
