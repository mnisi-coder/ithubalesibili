import { HttpClient } from '@angular/common/http';
import { inject, Injectable, REQUEST } from '@angular/core';
import { Observable } from 'rxjs';
import { PastPaperPage } from '../models/past-paper';

@Injectable({ providedIn: 'root' })
export class PastPapersService {
  private readonly http = inject(HttpClient);
  private readonly request = inject(REQUEST, { optional: true });

  getPapers(subjectSlug: string, year: number): Observable<PastPaperPage> {
    const apiPath = `/api/past-papers/${encodeURIComponent(subjectSlug)}/${year}.json`;
    return this.http.get<PastPaperPage>(this.resolveUrl(apiPath));
  }

  private resolveUrl(apiPath: string): string {
    if (!this.request) return apiPath;

    try {
      return new URL(apiPath, this.request.url).toString();
    } catch {
      return apiPath;
    }
  }
}
