import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AdminTutorSummary } from '../../core/models/tutor.model';
import { TutorApiService } from '../../core/services/tutor-api.service';

@Component({ selector: 'app-admin-tutor-list', standalone: true, imports: [DatePipe, ReactiveFormsModule, RouterLink], templateUrl: './admin-tutor-list.component.html', styleUrl: './admin-tutor-list.component.scss' })
export class AdminTutorListComponent implements OnInit {
  readonly tabs = [
    { label:'All', value:'ALL' }, { label:'Needs review', value:'SUBMITTED' }, { label:'Approved', value:'APPROVED' },
    { label:'Needs changes', value:'NEEDS_CHANGES' }, { label:'Rejected', value:'REJECTED' }, { label:'Suspended', value:'SUSPENDED' }
  ];
  readonly search = new FormControl('', { nonNullable: true });
  activeStatus = 'ALL'; tutors: AdminTutorSummary[] = []; total = 0; loading = true; errorMessage = '';
  constructor(private readonly api: TutorApiService) {}
  ngOnInit(): void { this.load(); }
  selectStatus(status: string): void { this.activeStatus = status; this.load(); }
  load(): void { this.loading = true; this.errorMessage = ''; this.api.adminList(this.activeStatus, this.search.value).pipe(finalize(() => this.loading = false)).subscribe({ next: result => { this.tutors=result.items;this.total=result.total; }, error:()=>this.errorMessage='Tutor records could not be loaded.' }); }
  subjectNames(tutor: AdminTutorSummary): string { return tutor.subjects.slice(0, 2).map(subject => subject.name).join(', ') || 'Not set'; }
  location(tutor: AdminTutorSummary): string { return [tutor.city, tutor.province].filter(Boolean).join(', ') || 'Not set'; }
}
