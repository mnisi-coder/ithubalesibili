import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PAST_PAPER_SUBJECTS } from '../../data/past-paper-catalog';
import { PastPaperDocument } from '../../models/past-paper';
import { PastPapersService } from '../../services/past-papers.service';

interface PaperGroup {
  session: string;
  papers: PastPaperDocument[];
}

@Component({
  selector: 'app-forpapersandmemos',
  imports: [CommonModule, RouterLink],
  templateUrl: './forpapersandmemos.component.html',
  styleUrl: './forpapersandmemos.component.scss'
})
export class ForpapersandmemosComponent implements OnInit {
  subjectName = '';
  year = 0;
  papers: PastPaperDocument[] = [];
  paperGroups: PaperGroup[] = [];
  loading = true;
  loadError = false;

  constructor(
    private route: ActivatedRoute,
    private pastPapersService: PastPapersService
  ) {}

  ngOnInit(): void {
    const routeSubject = this.route.snapshot.paramMap.get('subjectName') || '';
    const subject = PAST_PAPER_SUBJECTS.find(
      item => item.name.toLowerCase() === routeSubject.toLowerCase()
    );
    this.subjectName = subject?.name || routeSubject;
    this.year = Number(this.route.snapshot.paramMap.get('year'));
    this.loadPapers(subject?.slug || this.slugify(routeSubject));
  }

  loadPapers(subjectSlug?: string): void {
    const slug = subjectSlug || this.slugify(this.subjectName);
    this.loading = true;
    this.loadError = false;
    this.pastPapersService.getPapers(slug, this.year).subscribe({
      next: response => {
        this.papers = response.data;
        this.paperGroups = this.groupBySession(response.data);
        this.loading = false;
      },
      error: () => {
        this.papers = [];
        this.paperGroups = [];
        this.loading = false;
        this.loadError = true;
      }
    });
  }

  documentUrl(paper: PastPaperDocument): string {
    return paper.resolvedPdfUrl || paper.downloadUrl;
  }

  documentIcon(type: string): string {
    if (type === 'memorandum') return 'fa-circle-check';
    if (type === 'answer-book') return 'fa-book-open';
    if (type === 'exemplar') return 'fa-lightbulb';
    if (type === 'question-paper' || type === 'supplementary-paper') return 'fa-file-lines';
    return 'fa-paperclip';
  }

  documentClass(type: string): string {
    if (type === 'memorandum') return 'memo';
    if (type === 'question-paper' || type === 'supplementary-paper') return 'question-paper';
    return 'supporting';
  }

  trackByPaperId(_: number, paper: PastPaperDocument): string {
    return paper.id;
  }

  private groupBySession(papers: PastPaperDocument[]): PaperGroup[] {
    const groups = new Map<string, PastPaperDocument[]>();
    for (const paper of papers) {
      const session = paper.session || 'Other resources';
      if (!groups.has(session)) groups.set(session, []);
      groups.get(session)?.push(paper);
    }
    return [...groups.entries()].map(([session, groupedPapers]) => ({ session, papers: groupedPapers }));
  }

  private slugify(value: string): string {
    return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
}
