import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { schools } from '../../data/schools';
import { SUBJECTS } from '../../data/subjects';
import { EXAM_PAPERS } from '../../data/exampapersdata';
@Component({
  selector: 'app-landing-home',
  imports: [],
  templateUrl: './landing-home.component.html',
  styleUrl: './landing-home.component.scss'
})
export class LandingHomeComponent {

  readonly centreCount = schools.length;
  readonly provinceCount = new Set(schools.map(school => school.province)).size;
  readonly subjectCount = SUBJECTS.length;
  readonly paperYears = [...new Set(EXAM_PAPERS.map(paper => paper.year))].sort();
  readonly firstPaperYear = this.paperYears[0];
  readonly latestPaperYear = this.paperYears[this.paperYears.length - 1];

  constructor(private router: Router) {}

  learningcentres(){
    this.router.navigate(['learning-centres']);
  }

  examPapers(){
    this.router.navigate(['Subjects']);
  }
}
