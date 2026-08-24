import { Component } from '@angular/core';
import { SUBJECTS } from '../../data/subjects';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-subjectsearchandcards',
  imports: [ CommonModule ,  FormsModule],
  templateUrl: './subjectsearchandcards.component.html',
  styleUrl: './subjectsearchandcards.component.scss'
})
export class SubjectsearchandcardsComponent {
  constructor(private router: Router) {}
  subjects = SUBJECTS;
  searchText = '';

  get filteredSubjects() {
    return this.subjects.filter(subject =>
      subject.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  hasNoResults(): boolean {
    return this.searchText.length > 0 && this.filteredSubjects.length === 0;
  }

  openSubject(subject: any) {

    this.router.navigate(['/subject', subject.name]);
  }
}
