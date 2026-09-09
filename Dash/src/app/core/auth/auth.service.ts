import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, finalize, map, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthUser, UserRole } from '../models/auth.model';

interface ApiEnvelope<T> { data: T; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly csrfStorageKey = 'second_chance_csrf_token';
  private readonly userSubject = new BehaviorSubject<AuthUser | null>(null);
  readonly user$ = this.userSubject.asObservable();
  private sessionChecked = false;

  constructor(private readonly http: HttpClient) {}

  get user(): AuthUser | null { return this.userSubject.value; }

  login(email: string, password: string): Observable<AuthUser> {
    return this.http.post<ApiEnvelope<{ user: AuthUser; csrfToken?: string }>>(`${environment.apiBaseUrl}/auth/login`, { email, password }, { withCredentials: true }).pipe(
      map(response => {
        if (response.data.csrfToken) {
          sessionStorage.setItem(this.csrfStorageKey, response.data.csrfToken);
        } else {
          sessionStorage.removeItem(this.csrfStorageKey);
        }
        return response.data.user;
      }),
      tap(user => { this.userSubject.next(user); this.sessionChecked = true; })
    );
  }

  ensureSession(): Observable<AuthUser | null> {
    if (this.sessionChecked) return of(this.userSubject.value);
    return this.http.get<ApiEnvelope<{ user: AuthUser }>>(`${environment.apiBaseUrl}/auth/me`, { withCredentials: true }).pipe(
      map(response => response.data.user),
      tap(user => { this.userSubject.next(user); this.sessionChecked = true; }),
      catchError(() => { this.userSubject.next(null); this.sessionChecked = true; return of(null); })
    );
  }

  logout(): Observable<void> {
    return this.http.post<ApiEnvelope<unknown>>(`${environment.apiBaseUrl}/auth/logout`, {}, { withCredentials: true }).pipe(
      tap(() => this.userSubject.next(null)),
      map(() => undefined),
      finalize(() => sessionStorage.removeItem(this.csrfStorageKey))
    );
  }

  hasAnyRole(roles: UserRole[]): boolean {
    return !!this.user && roles.some(role => this.user!.roles.includes(role));
  }
}
