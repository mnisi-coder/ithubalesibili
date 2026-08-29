import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { AuthService } from '../auth/auth.service';
import { UserRole } from '../models/auth.model';

const forRoles = (roles: UserRole[]): CanActivateFn => () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.ensureSession().pipe(map(user => {
    if (!user) return router.createUrlTree(['/login']);
    return roles.some(role => user.roles.includes(role)) ? true : router.createUrlTree(user.roles.includes('TUTOR') ? ['/tutor'] : ['/dashboard']);
  }));
};

export const adminGuard = forRoles(['ADMIN', 'SUPER_ADMIN']);
export const tutorGuard = forRoles(['TUTOR']);
