import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { map } from 'rxjs';
import { AuthService } from '../auth/auth.service';
export const authGuard = () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    return auth.ensureSession().pipe(map(user => user ? true : router.createUrlTree(['/login'])));
};
//# sourceMappingURL=auth.guard.js.map