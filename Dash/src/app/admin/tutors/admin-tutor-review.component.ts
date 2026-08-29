import { CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AdminTutor } from '../../core/models/tutor.model';
import { TutorApiService } from '../../core/services/tutor-api.service';

@Component({ selector: 'app-admin-tutor-review', standalone: true, imports: [CurrencyPipe, ReactiveFormsModule, RouterLink], templateUrl: './admin-tutor-review.component.html', styleUrl: './admin-tutor-review.component.scss' })
export class AdminTutorReviewComponent implements OnInit {
  tutor: AdminTutor | null = null; loading = true; acting = ''; message = ''; errorMessage = '';
  readonly note = new FormControl('', { nonNullable: true });
  constructor(private readonly route: ActivatedRoute, private readonly api: TutorApiService) {}
  ngOnInit(): void { this.api.adminGet(Number(this.route.snapshot.paramMap.get('id'))).pipe(finalize(()=>this.loading=false)).subscribe({next:tutor=>{this.tutor=tutor;this.note.setValue(tutor.adminNotes??'');},error:()=>this.errorMessage='Tutor profile could not be loaded.'}); }
  action(action: string): void { if(!this.tutor)return; this.acting=action;this.message='';this.errorMessage='';this.api.adminAction(this.tutor.id,action,this.note.value).pipe(finalize(()=>this.acting='')).subscribe({next:tutor=>{this.tutor=tutor;this.message=`Action completed: ${action.replace('-',' ')}.`;},error:error=>this.errorMessage=error?.error?.error?.message??'The moderation action could not be completed.'}); }
  location(tutor: AdminTutor): string { return [tutor.area, tutor.city, tutor.province].filter(Boolean).join(', ') || 'Location not set'; }
}
