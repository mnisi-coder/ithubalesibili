import { DOCUMENT } from '@angular/common';
import { Component, DestroyRef, Inject, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { finalize } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TutorCardComponent } from '../../Components/tutor-card/tutor-card.component';
import { TutorFiltersComponent } from '../../Components/tutor-filters/tutor-filters.component';
import { NavComponent } from '../../Components/nav/nav.component';
import { FooterComponent } from '../../Components/footer/footer.component';
import { SubjectOption, TutorFilters, TutorListResult } from '../../models/tutor.model';
import { TutorService } from '../../services/tutor.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-tutors-page',
  standalone: true,
  imports: [NavComponent, TutorCardComponent, TutorFiltersComponent, FooterComponent],
  templateUrl: './tutors-page.component.html',
  styleUrl: './tutors-page.component.scss'
})
export class TutorsPageComponent implements OnInit {
  filters: TutorFilters = { page: 1, pageSize: 12, sort: 'newest' };
  subjects: SubjectOption[] = [];
  result: TutorListResult = { items: [], total: 0, page: 1, pageSize: 12, totalPages: 0 };
  loading = true;
  errorMessage = '';

  constructor(
    private readonly tutorService: TutorService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly destroyRef: DestroyRef,
    private readonly title: Title,
    private readonly meta: Meta,
    @Inject(DOCUMENT) private readonly document: Document
  ) {}

  ngOnInit(): void {
    this.setMetadata();
    this.tutorService.subjects().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: subjects => this.subjects = subjects,
      error: () => this.subjects = []
    });
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
      this.filters = this.fromParams(params);
      this.load();
    });
  }

  updateFilters(filters: TutorFilters): void {
    this.router.navigate([], { relativeTo: this.route, queryParams: this.clean({ ...filters, page: 1, pageSize: 12 }) });
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.result.totalPages || page === this.result.page) return;
    this.router.navigate([], { relativeTo: this.route, queryParams: this.clean({ ...this.filters, page }) });
  }

  get pageNumbers(): number[] {
    const totalPages = Math.max(1, this.result.totalPages);
    const firstPage = Math.max(1, Math.min(this.result.page - 2, totalPages - 4));
    const lastPage = Math.min(totalPages, firstPage + 4);
    return Array.from({ length: lastPage - firstPage + 1 }, (_, index) => firstPage + index);
  }

  private load(): void {
    this.loading = true;
    this.errorMessage = '';
    this.tutorService.list(this.filters).pipe(
      finalize(() => this.loading = false),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: result => this.result = result,
      error: () => {
        this.result = { items: [], total: 0, page: 1, pageSize: 12, totalPages: 0 };
        this.errorMessage = 'Tutor results could not be loaded. Please try again shortly.';
      }
    });
  }

  private fromParams(params: ParamMap): TutorFilters {
    const numberValue = (name: string): number | null => {
      const value = params.get(name);
      return value !== null && value !== '' && Number.isFinite(Number(value)) ? Number(value) : null;
    };
    return this.clean({
      q: params.get('q') ?? '', subject: params.get('subject') ?? '', province: params.get('province') ?? '',
      city: params.get('city') ?? '', area: params.get('area') ?? '', mode: params.get('mode') ?? '',
      level: params.get('level') ?? '', minRate: numberValue('minRate'), maxRate: numberValue('maxRate'),
      sort: params.get('sort') ?? 'newest', page: Math.max(1, numberValue('page') ?? 1), pageSize: 12
    });
  }

  private clean(filters: TutorFilters): TutorFilters {
    return Object.fromEntries(Object.entries(filters).filter(([, value]) => value !== '' && value !== null && value !== undefined)) as TutorFilters;
  }

  private setMetadata(): void {
    const pageTitle = 'Find Tutors in South Africa | Second Chance South Africa';
    const description = 'Search reviewed tutor profiles by subject, province, city, learner level and online or in-person lesson options.';
    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.setCanonical(`${environment.publicSiteUrl}/tutors`);
  }

  private setCanonical(url: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'canonical';
      this.document.head.appendChild(link);
    }
    link.href = url;
  }
}
