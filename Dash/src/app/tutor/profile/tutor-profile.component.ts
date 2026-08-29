import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { forkJoin, finalize } from 'rxjs';
import { environment } from '../../../environments/environment';
import { SubjectOption, TutorProfile, TutorQualification } from '../../core/models/tutor.model';
import { TutorApiService } from '../../core/services/tutor-api.service';

@Component({ selector: 'app-tutor-profile', standalone: true, imports: [ReactiveFormsModule], templateUrl: './tutor-profile.component.html', styleUrl: './tutor-profile.component.scss' })
export class TutorProfileComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  profile: TutorProfile | null = null;
  subjects: SubjectOption[] = [];
  selectedSubjects = new Map<number, Set<string>>();
  loading = true;
  saving = '';
  message = '';
  errorMessage = '';
  editingQualificationId: number | null = null;
  readonly levels = ['Grade 8','Grade 9','Grade 10','Grade 11','Grade 12','Matric Rewrite','Matric Upgrade','Adult Education'];
  readonly provinces = ['Eastern Cape','Free State','Gauteng','KwaZulu-Natal','Limpopo','Mpumalanga','North West','Northern Cape','Western Cape'];
  readonly publicSiteUrl = environment.publicSiteUrl;

  readonly profileForm = this.fb.nonNullable.group({
    displayName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(120)]],
    headline: ['', Validators.maxLength(180)], profileDescription: ['', Validators.maxLength(4000)],
    teachingApproach: ['', Validators.maxLength(4000)], profileImagePath: ['', Validators.maxLength(500)],
    yearsExperience: [null as number | null], province: [''], city: [''], area: [''],
    offersOnline: [false], offersInPerson: [false], travelRadiusKm: [null as number | null],
    hourlyRate: [null as number | null], rateNote: ['', Validators.maxLength(255)],
    languagesText: [''], availabilityText: [''], publicWhatsapp: [''], publicPhone: [''],
    publicEmail: ['', Validators.email], contactPreference: [''], contactConsent: [false]
  });
  readonly qualificationForm = this.fb.nonNullable.group({
    qualificationName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(180)]],
    institutionName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(180)]],
    yearCompleted: [null as number | null], isPublic: [true]
  });

  constructor(private readonly api: TutorApiService, readonly route: ActivatedRoute) {}

  ngOnInit(): void {
    forkJoin({ profile: this.api.getProfile(), subjects: this.api.subjects() }).subscribe({
      next: ({ profile, subjects }) => { this.subjects = subjects; this.applyProfile(profile); this.loading = false; },
      error: () => { this.errorMessage = 'Your tutor profile could not be loaded.'; this.loading = false; }
    });
  }

  saveProfile(): void {
    if (this.profileForm.invalid) { this.profileForm.markAllAsTouched(); return; }
    this.start('profile');
    const raw = this.profileForm.getRawValue();
    this.api.updateProfile({
      ...raw,
      languages: raw.languagesText.split(',').map(value => value.trim()).filter(Boolean),
      availability: raw.availabilityText.split('\n').map(value => value.trim()).filter(Boolean),
      languagesText: undefined, availabilityText: undefined
    }).pipe(finalize(() => this.saving = '')).subscribe({
      next: profile => { this.applyProfile(profile); this.message = 'Profile details saved. Changes require review before they can be public.'; },
      error: error => this.errorMessage = this.apiError(error, 'Profile details could not be saved.')
    });
  }

  isSelected(subjectId: number, level: string): boolean { return this.selectedSubjects.get(subjectId)?.has(level) ?? false; }
  toggleLevel(subjectId: number, level: string, checked: boolean): void {
    const levels = this.selectedSubjects.get(subjectId) ?? new Set<string>();
    checked ? levels.add(level) : levels.delete(level);
    levels.size ? this.selectedSubjects.set(subjectId, levels) : this.selectedSubjects.delete(subjectId);
  }
  saveSubjects(): void {
    const selections = [...this.selectedSubjects.entries()].map(([subjectId, levels]) => ({ subjectId, levels: [...levels] }));
    this.start('subjects');
    this.api.updateSubjects(selections).pipe(finalize(() => this.saving = '')).subscribe({
      next: profile => { this.applyProfile(profile); this.message = 'Subjects and learner levels saved.'; },
      error: error => this.errorMessage = this.apiError(error, 'Subjects could not be saved.')
    });
  }

  editQualification(qualification: TutorQualification): void {
    this.editingQualificationId = qualification.id;
    this.qualificationForm.setValue({ qualificationName: qualification.qualificationName, institutionName: qualification.institutionName, yearCompleted: qualification.yearCompleted, isPublic: qualification.isPublic });
  }
  cancelQualificationEdit(): void { this.editingQualificationId = null; this.qualificationForm.reset({ qualificationName:'', institutionName:'', yearCompleted:null, isPublic:true }); }
  saveQualification(): void {
    if (this.qualificationForm.invalid) { this.qualificationForm.markAllAsTouched(); return; }
    this.start('qualification');
    const request = this.editingQualificationId
      ? this.api.updateQualification(this.editingQualificationId, this.qualificationForm.getRawValue())
      : this.api.addQualification(this.qualificationForm.getRawValue());
    request.pipe(finalize(() => this.saving = '')).subscribe({
      next: profile => { this.applyProfile(profile); this.cancelQualificationEdit(); this.message = 'Qualification saved. It remains unverified until reviewed by an administrator.'; },
      error: error => this.errorMessage = this.apiError(error, 'The qualification could not be saved.')
    });
  }
  deleteQualification(id: number): void {
    this.start('qualification');
    this.api.deleteQualification(id).pipe(finalize(() => this.saving = '')).subscribe({
      next: profile => { this.applyProfile(profile); this.message = 'Qualification removed.'; },
      error: error => this.errorMessage = this.apiError(error, 'The qualification could not be removed.')
    });
  }
  submit(): void {
    this.start('submit');
    this.api.submit().pipe(finalize(() => this.saving = '')).subscribe({
      next: profile => { this.applyProfile(profile); this.message = 'Profile submitted for administrator review.'; },
      error: error => this.errorMessage = this.apiError(error, 'The profile is not ready to submit.')
    });
  }

  private applyProfile(profile: TutorProfile): void {
    this.profile = profile;
    this.profileForm.patchValue({
      displayName: profile.displayName, headline: profile.headline ?? '', profileDescription: profile.profileDescription ?? '',
      teachingApproach: profile.teachingApproach ?? '', profileImagePath: profile.profileImagePath ?? '',
      yearsExperience: profile.yearsExperience, province: profile.province ?? '', city: profile.city ?? '', area: profile.area ?? '',
      offersOnline: profile.offersOnline, offersInPerson: profile.offersInPerson, travelRadiusKm: profile.travelRadiusKm,
      hourlyRate: profile.hourlyRate, rateNote: profile.rateNote ?? '', languagesText: profile.languages.join(', '),
      availabilityText: profile.availability.join('\n'), publicWhatsapp: profile.publicWhatsapp ?? '', publicPhone: profile.publicPhone ?? '',
      publicEmail: profile.publicEmail ?? '', contactPreference: profile.contactPreference ?? '', contactConsent: profile.contactConsent
    }, { emitEvent: false });
    this.selectedSubjects = new Map(profile.subjects.map(subject => [subject.id, new Set(subject.levels)]));
  }
  private start(section: string): void { this.saving = section; this.message = ''; this.errorMessage = ''; }
  private apiError(error: any, fallback: string): string {
    const details = error?.error?.error?.details;
    return details ? Object.values(details).flat().join(' ') : error?.error?.error?.message ?? fallback;
  }
}
