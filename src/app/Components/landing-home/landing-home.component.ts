import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing-home',
  imports: [],
  templateUrl: './landing-home.component.html',
  styleUrl: './landing-home.component.scss'
})
export class LandingHomeComponent {
  constructor(private router: Router) {}

  learningcentres(){
    this.router.navigate(['learning-centres']);
  }

  examPapers(){
    this.router.navigate(['/subjects']);
  }
}
