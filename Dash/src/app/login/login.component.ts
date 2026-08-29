import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../core/auth/auth.service';

@Component({ selector: 'app-login', standalone: true, imports: [ReactiveFormsModule], templateUrl: './login.component.html', styleUrl: './login.component.scss' })
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  loading = false;
  errorMessage = '';
  readonly form = this.fb.nonNullable.group({ email: ['', [Validators.required, Validators.email]], password: ['', Validators.required] });

  constructor(private readonly auth: AuthService, private readonly router: Router) {}

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true; this.errorMessage = '';
    this.auth.login(this.form.controls.email.value, this.form.controls.password.value).pipe(finalize(() => this.loading = false)).subscribe({
      next: user => this.router.navigateByUrl(user.roles.some(role => role === 'ADMIN' || role === 'SUPER_ADMIN') ? '/dashboard' : '/tutor'),
      error: () => this.errorMessage = 'The email or password is incorrect.'
    });
  }
}
