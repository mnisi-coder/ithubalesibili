import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map, timeout } from 'rxjs';
import { environment } from '../../environments/environment';
import { PublicTutor, SubjectOption, TutorFilters, TutorListResult } from '../models/tutor.model';

interface ApiEnvelope<T> {
  data: T;
}

@Injectable({ providedIn: 'root' })
export class TutorService {
  private readonly baseUrl = environment.apiBaseUrl;
  private readonly requestTimeoutMs = 15000;

  constructor(private readonly http: HttpClient) {}

  list(filters: TutorFilters): Observable<TutorListResult> {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, String(value));
      }
    }
    return this.http.get<ApiEnvelope<TutorListResult>>(`${this.baseUrl}/tutors`, { params })
      .pipe(timeout(this.requestTimeoutMs), map(response => response.data));
  }

  get(slug: string): Observable<PublicTutor> {
    return this.http.get<ApiEnvelope<PublicTutor>>(`${this.baseUrl}/tutors/${encodeURIComponent(slug)}`)
      .pipe(timeout(this.requestTimeoutMs), map(response => response.data));
  }

  subjects(): Observable<SubjectOption[]> {
    return this.http.get<ApiEnvelope<SubjectOption[]>>(`${this.baseUrl}/subjects`)
      .pipe(timeout(this.requestTimeoutMs), map(response => response.data));
  }

  report(payload: {
    tutorProfileId: number;
    reason: string;
    message: string;
    contactName?: string;
    contactEmail?: string;
    contactPhone?: string;
  }): Observable<{ id: number; message: string }> {
    return this.http.post<ApiEnvelope<{ id: number; message: string }>>(`${this.baseUrl}/enquiries`, {
      type: 'TUTOR_REPORT',
      ...payload
    }).pipe(map(response => response.data));
  }
}
