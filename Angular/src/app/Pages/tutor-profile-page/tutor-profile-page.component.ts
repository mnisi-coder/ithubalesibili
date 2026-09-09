import { CurrencyPipe, DOCUMENT } from '@angular/common';
import { Component, DestroyRef, inject, Inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize, switchMap } from 'rxjs';
import { PublicTutor } from '../../models/tutor.model';
import { TutorService } from '../../services/tutor.service';
import { environment } from '../../../environments/environment';
import { NavComponent } from '../../Components/nav/nav.component';
import { FooterComponent } from '../../Components/footer/footer.component';

@Component({
  selector: 'app-tutor-profile-page',
  standalone: true,
  imports: [CurrencyPipe, ReactiveFormsModule, RouterLink, NavComponent, FooterComponent],
  templateUrl: './tutor-profile-page.component.html',
  styleUrl: './tutor-profile-page.component.scss'
})
export class TutorProfilePageComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  tutor: PublicTutor | null = null;
  loading = true;
  notFound = false;
  imageFailed = false;
  reportOpen = false;
  reportSending = false;
  reportSuccess = '';
  reportError = '';
  readonly reportForm = this.fb.nonNullable.group({
    reason: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(120)]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(4000)]],
    contactName: ['', Validators.maxLength(120)],
    contactEmail: ['', Validators.email],
    contactPhone: ['', Validators.maxLength(30)]
  });

  constructor(
    private readonly route: ActivatedRoute,
    private readonly tutorService: TutorService,
    private readonly destroyRef: DestroyRef,
    private readonly title: Title,
    private readonly meta: Meta,
    @Inject(DOCUMENT) private readonly document: Document
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        this.loading = true;
        this.notFound = false;
        return this.tutorService.get(params.get('slug') ?? '').pipe(finalize(() => this.loading = false));
      }),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: tutor => { this.tutor = tutor; this.setMetadata(tutor); },
      error: () => { this.notFound = true; this.setNotFoundMetadata(); }
    });
  }

  submitReport(): void {
    if (!this.tutor || this.reportForm.invalid) {
      this.reportForm.markAllAsTouched();
      return;
    }
    this.reportSending = true;
    this.reportError = '';
    this.tutorService.report({ tutorProfileId: this.tutor.id, ...this.reportForm.getRawValue() }).pipe(
      finalize(() => this.reportSending = false),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: response => { this.reportSuccess = response.message; this.reportForm.reset(); },
      error: () => this.reportError = 'The report could not be sent. Please try again.'
    });
  }

  get initials(): string {
    return (this.tutor?.displayName ?? '').split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
  }

  get location(): string {
    return [this.tutor?.area, this.tutor?.city, this.tutor?.province].filter(Boolean).join(', ');
  }

  get firstName(): string {
    return this.tutor?.displayName.split(/\s+/)[0] ?? 'the tutor';
  }

  get lessonMode(): string {
    if (this.tutor?.offersOnline && this.tutor.offersInPerson) return 'Online and in-person lessons';
    if (this.tutor?.offersOnline) return 'Online lessons';
    if (this.tutor?.offersInPerson) return 'In-person lessons';
    return 'Lesson format available on request';
  }

  get experienceLabel(): string {
    const years = this.tutor?.yearsExperience;
    if (years === null || years === undefined) return 'Ask the tutor';
    return `${years} ${years === 1 ? 'year' : 'years'} experience`;
  }

  get hasContact(): boolean {
    return !!(this.tutor?.contact.whatsappUrl || this.tutor?.contact.email || this.tutor?.contact.phone);
  }

  private setMetadata(tutor: PublicTutor): void {
    const subject = tutor.subjects[0]?.name ?? 'Education';
    const location = tutor.city || tutor.province || 'South Africa';
    const pageTitle = `${tutor.displayName} – ${subject} Tutor in ${location} | Second Chance South Africa`;
    const description = tutor.headline || `View ${tutor.displayName}'s reviewed tutor profile, subjects, learner levels and lesson options.`;
    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'profile' });
    if (tutor.profileImageUrl) this.meta.updateTag({ property: 'og:image', content: tutor.profileImageUrl });
    this.setCanonical(`${environment.publicSiteUrl}/tutors/${tutor.slug}`);
  }

  private setNotFoundMetadata(): void {
    this.title.setTitle('Tutor profile unavailable | Second Chance South Africa');
    this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
  }

  private setCanonical(url: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) { link = this.document.createElement('link'); link.rel = 'canonical'; this.document.head.appendChild(link); }
    link.href = url;
  }
}
