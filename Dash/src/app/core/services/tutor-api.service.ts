import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map, timeout } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AdminTutor, AdminTutorSummary, SubjectOption, TutorProfile } from '../models/tutor.model';

interface Envelope<T> { data: T; }

@Injectable({ providedIn: 'root' })
export class TutorApiService {
  private readonly requestTimeoutMs = 15000;
  constructor(private readonly http: HttpClient) {}
  getProfile(): Observable<TutorProfile> { return this.http.get<Envelope<TutorProfile>>(`${environment.apiBaseUrl}/tutor/profile`).pipe(map(r => r.data)); }
  updateProfile(profile: Record<string, unknown>): Observable<TutorProfile> { return this.http.put<Envelope<TutorProfile>>(`${environment.apiBaseUrl}/tutor/profile`, profile).pipe(map(r => r.data)); }
  subjects(): Observable<SubjectOption[]> { return this.http.get<Envelope<SubjectOption[]>>(`${environment.apiBaseUrl}/subjects`).pipe(map(r => r.data)); }
  updateSubjects(subjects: { subjectId: number; levels: string[] }[]): Observable<TutorProfile> { return this.http.put<Envelope<TutorProfile>>(`${environment.apiBaseUrl}/tutor/subjects`, { subjects }).pipe(map(r => r.data)); }
  addQualification(qualification: Record<string, unknown>): Observable<TutorProfile> { return this.http.post<Envelope<TutorProfile>>(`${environment.apiBaseUrl}/tutor/qualifications`, qualification).pipe(map(r => r.data)); }
  updateQualification(id: number, qualification: Record<string, unknown>): Observable<TutorProfile> { return this.http.put<Envelope<TutorProfile>>(`${environment.apiBaseUrl}/tutor/qualifications/${id}`, qualification).pipe(map(r => r.data)); }
  deleteQualification(id: number): Observable<TutorProfile> { return this.http.delete<Envelope<TutorProfile>>(`${environment.apiBaseUrl}/tutor/qualifications/${id}`).pipe(map(r => r.data)); }
  submit(): Observable<TutorProfile> { return this.http.post<Envelope<TutorProfile>>(`${environment.apiBaseUrl}/tutor/profile/submit`, {}).pipe(map(r => r.data)); }
  adminList(status = 'ALL', q = ''): Observable<{ items: AdminTutorSummary[]; total: number }> {
    const params = new HttpParams().set('status', status).set('q', q);
    return this.http.get<Envelope<{ items: AdminTutorSummary[]; total: number }>>(`${environment.apiBaseUrl}/admin/tutors`, { params }).pipe(timeout(this.requestTimeoutMs), map(r => r.data));
  }
  adminGet(id: number): Observable<AdminTutor> { return this.http.get<Envelope<AdminTutor>>(`${environment.apiBaseUrl}/admin/tutors/${id}`).pipe(timeout(this.requestTimeoutMs), map(r => r.data)); }
  adminAction(id: number, action: string, note: string): Observable<AdminTutor> { return this.http.post<Envelope<AdminTutor>>(`${environment.apiBaseUrl}/admin/tutors/${id}/${action}`, { note }).pipe(map(r => r.data)); }
}
