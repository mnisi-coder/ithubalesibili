import { Component } from '@angular/core';

import { ActivatedRoute, RouterLink } from '@angular/router';
import { EXAM_PAPERS } from '../../data/exampapersdata';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-forpapersandmemos',
  imports: [CommonModule, RouterLink],
  templateUrl: './forpapersandmemos.component.html',
  styleUrl: './forpapersandmemos.component.scss'
})
export class ForpapersandmemosComponent {
  subjectName = '';
  year = 0;

  papers: any[] = [];

  constructor(
    private route: ActivatedRoute
  ) {}

  ngOnInit() {

    this.subjectName =
      this.route.snapshot.paramMap.get('subjectName') || '';

    this.year = Number(
      this.route.snapshot.paramMap.get('year')
    );

    this.papers = EXAM_PAPERS.filter(
      paper =>
        paper.subject === this.subjectName &&
        paper.year === this.year
    );
  }

  get resourceCount() {
    return this.papers.reduce((total, paper) => {
      return total + ['url', 'memo', 'answerbook', 'annexure', 'addendum']
        .filter(field => this.isValidResourceUrl(paper[field])).length;
    }, 0);
  }

  isValidResourceUrl(value: unknown) {
    return typeof value === 'string' && /^https?:\/\//i.test(value);
  }

}
