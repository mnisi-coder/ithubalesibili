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
    request.flush({ data: { user: { id: 4, email: 'tutor@example.com', displayName: 'Tutor', roles: ['TUTOR'] } } });
    expect(service.hasAnyRole(['ADMIN', 'SUPER_ADMIN'])).toBeFalse();
    http.verify();
  });
});
