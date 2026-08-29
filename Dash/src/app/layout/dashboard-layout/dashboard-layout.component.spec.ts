import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { provideRouter } from '@angular/router';
import { DashboardLayoutComponent } from './dashboard-layout.component';
import { AuthService } from '../../core/auth/auth.service';

describe('DashboardLayoutComponent', () => {
  it('shows tutor navigation without administrative links for a tutor role', async () => {
    const auth = {
      user: { id: 1, email: 'tutor@example.com', displayName: 'Tutor', roles: ['TUTOR'] },
      hasAnyRole: (roles: string[]) => roles.includes('TUTOR'),
      logout: () => of(undefined)
    };
    await TestBed.configureTestingModule({ imports: [DashboardLayoutComponent], providers: [provideRouter([]), { provide: AuthService, useValue: auth }] }).compileComponents();
    const fixture: ComponentFixture<DashboardLayoutComponent> = TestBed.createComponent(DashboardLayoutComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('My profile');
    expect(fixture.nativeElement.textContent).not.toContain('Tutor management');
  });
});
