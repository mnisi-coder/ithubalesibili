export type UserRole = 'SUPER_ADMIN' | 'ADMIN' | 'TUTOR';

export interface AuthUser {
  id: number;
  email: string;
  displayName: string;
  roles: UserRole[];
}
