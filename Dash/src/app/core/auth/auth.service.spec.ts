import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { environment } from '../../../environments/environment';

describe('AuthService', () => {
  it('uses the PHP login response as the authenticated role source', () => {
    TestBed.configureTestingModule({ providers: [AuthService, provideHttpClient(), provideHttpClientTesting()] });
    const service = TestBed.inject(AuthService);
    const http = TestBed.inject(HttpTestingController);
    service.login('tutor@example.com', 'secret').subscribe(user => expect(user.roles).toEqual(['TUTOR']));
    const request = http.expectOne(`${environment.apiBaseUrl}/auth/login`);
    expect(request.request.withCredentials).toBeTrue();
    request.flush({ data: { user: { id: 4, email: 'tutor@example.com', displayName: 'Tutor', roles: ['TUTOR'] }, csrfToken: 'csrf-token' } });
    expect(service.hasAnyRole(['ADMIN', 'SUPER_ADMIN'])).toBeFalse();
    expect(sessionStorage.getItem('second_chance_csrf_token')).toBe('csrf-token');
    sessionStorage.removeItem('second_chance_csrf_token');
    http.verify();
  });

  it('supports the deployed login response before csrfToken is added', () => {
    TestBed.configureTestingModule({ providers: [AuthService, provideHttpClient(), provideHttpClientTesting()] });
    const service = TestBed.inject(AuthService);
    const http = TestBed.inject(HttpTestingController);
    sessionStorage.setItem('second_chance_csrf_token', 'stale-token');
    service.login('admin@example.com', 'secret').subscribe(user => expect(user.roles).toEqual(['ADMIN']));
    const request = http.expectOne(`${environment.apiBaseUrl}/auth/login`);
    request.flush({ data: { user: { id: 1, email: 'admin@example.com', displayName: 'Administrator', roles: ['ADMIN'] } } });
    expect(sessionStorage.getItem('second_chance_csrf_token')).toBeNull();
    http.verify();
  });
});
