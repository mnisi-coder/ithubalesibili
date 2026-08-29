import { authGuard } from './core/guards/auth.guard';
import { adminGuard, tutorGuard } from './core/guards/role.guard';
import { LoginComponent } from './login/login.component';
import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout.component';
import { OverviewComponent } from './shared/overview/overview.component';
import { TutorProfileComponent } from './tutor/profile/tutor-profile.component';
import { AdminTutorListComponent } from './admin/tutors/admin-tutor-list.component';
import { AdminTutorReviewComponent } from './admin/tutors/admin-tutor-review.component';
export const routes = [
    { path: 'login', component: LoginComponent, title: 'Sign in | Second Chance Management' },
    {
        path: '', component: DashboardLayoutComponent, canActivate: [authGuard], children: [
            { path: 'dashboard', component: OverviewComponent, canActivate: [adminGuard], data: { role: 'ADMIN' }, title: 'Admin overview' },
            { path: 'tutors', component: AdminTutorListComponent, canActivate: [adminGuard], title: 'Tutor management' },
            { path: 'tutors/:id', component: AdminTutorReviewComponent, canActivate: [adminGuard], title: 'Review tutor' },
            { path: 'tutor', component: OverviewComponent, canActivate: [tutorGuard], data: { role: 'TUTOR' }, title: 'Tutor overview' },
            { path: 'tutor/profile', component: TutorProfileComponent, canActivate: [tutorGuard], title: 'My tutor profile' },
            { path: 'tutor/subjects', component: TutorProfileComponent, canActivate: [tutorGuard], title: 'Tutor subjects' },
            { path: 'tutor/qualifications', component: TutorProfileComponent, canActivate: [tutorGuard], title: 'Tutor qualifications' },
            { path: 'tutor/availability', component: TutorProfileComponent, canActivate: [tutorGuard], title: 'Tutor availability' },
            { path: 'tutor/status', component: TutorProfileComponent, canActivate: [tutorGuard], title: 'Profile status' },
            { path: '', pathMatch: 'full', redirectTo: 'dashboard' }
        ]
    },
    { path: '**', redirectTo: '' }
];
//# sourceMappingURL=app.routes.js.map