import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';

@Component({ selector: 'app-dashboard-layout', standalone: true, imports: [RouterLink, RouterLinkActive, RouterOutlet], templateUrl: './dashboard-layout.component.html', styleUrl: './dashboard-layout.component.scss' })
export class DashboardLayoutComponent {
  menuOpen = false;
  constructor(readonly auth: AuthService, private readonly router: Router) {}
  get isAdmin(): boolean { return this.auth.hasAnyRole(['ADMIN', 'SUPER_ADMIN']); }
  logout(): void { this.auth.logout().subscribe({ next: () => this.router.navigateByUrl('/login'), error: () => this.router.navigateByUrl('/login') }); }
}
