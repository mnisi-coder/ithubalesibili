import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { PAST_PAPER_SUBJECTS, PastPaperYearSummary } from '../../data/past-paper-catalog';

@Component({
  selector: 'app-subjectyearssearchandcards',
  imports: [CommonModule, RouterLink],
  templateUrl: './subjectyearssearchandcards.component.html',
  styleUrl: './subjectyearssearchandcards.component.scss'
})
export class SubjectyearssearchandcardsComponent {


  subjectName = '';

  years: PastPaperYearSummary[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.subjectName =
      this.route.snapshot.paramMap.get('subjectName') || '';

    const subject = PAST_PAPER_SUBJECTS.find(
      item => item.name.toLowerCase() === this.subjectName.toLowerCase()
    );
    if (subject) {
      this.subjectName = subject.name;
      this.years = subject.years;
    }
  }

  get earliestYear(): number | null {
    return this.years.length ? Math.min(...this.years.map(item => item.year)) : null;
  }

  get latestYear(): number | null {
    return this.years.length ? Math.max(...this.years.map(item => item.year)) : null;
  }

  openYear(year: PastPaperYearSummary) {
    this.router.navigate([
      '/papers',
      this.subjectName,
      year.year
    ]);
  }

}
