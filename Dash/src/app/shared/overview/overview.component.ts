import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { TutorApiService } from '../../core/services/tutor-api.service';
import { TutorProfile } from '../../core/models/tutor.model';

@Component({ selector: 'app-overview', standalone: true, imports: [RouterLink], templateUrl: './overview.component.html', styleUrl: './overview.component.scss' })
export class OverviewComponent implements OnInit {
  profile: TutorProfile | null = null;
  constructor(readonly auth: AuthService, private readonly api: TutorApiService) {}
  get isAdmin(): boolean { return this.auth.hasAnyRole(['ADMIN','SUPER_ADMIN']); }
  ngOnInit(): void { if (!this.isAdmin) this.api.getProfile().subscribe({ next: profile => this.profile = profile }); }
}
