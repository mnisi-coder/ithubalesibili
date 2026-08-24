import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EXAM_PAPERS } from '../../data/exampapersdata';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-subjectyearssearchandcards',
  imports: [CommonModule, RouterLink],
  templateUrl: './subjectyearssearchandcards.component.html',
  styleUrl: './subjectyearssearchandcards.component.scss'
})
export class SubjectyearssearchandcardsComponent {


  subjectName = '';

  years: number[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.subjectName =
      this.route.snapshot.paramMap.get('subjectName') || '';

    this.years = [...new Set(
      EXAM_PAPERS
        .filter(paper => paper.subject === this.subjectName)
        .map(paper => paper.year)
    )].sort((a, b) => b - a);
  }

  getPaperCount(year: number) {
    return EXAM_PAPERS.filter(
      paper => paper.subject === this.subjectName && paper.year === year
    ).length;
  }

  openYear(year: number) {
    this.router.navigate([
      '/papers',
      this.subjectName,
      year
    ]);
  }

}
