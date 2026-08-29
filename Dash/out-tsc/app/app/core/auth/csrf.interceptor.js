import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';
import { environment } from '../../../environments/environment';
export const csrfInterceptor = (request, next) => {
    const document = inject(DOCUMENT);
    let updated = request;
    if (request.url.startsWith(environment.apiBaseUrl)) {
        updated = updated.clone({ withCredentials: true });
        if (!['GET', 'HEAD', 'OPTIONS'].includes(request.method)) {
            const cookie = document.cookie.split('; ').find(item => item.startsWith('XSRF-TOKEN='));
            if (cookie)
                updated = updated.clone({ setHeaders: { 'X-CSRF-Token': decodeURIComponent(cookie.split('=').slice(1).join('=')) } });
        }
    }
    return next(updated);
};
//# sourceMappingURL=csrf.interceptor.js.map