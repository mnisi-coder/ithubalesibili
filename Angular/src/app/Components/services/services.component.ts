import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  constructor(private router: Router) {}

  learningcentres(){
    this.router.navigate(['learning-centres']);
  }

  examPapers(){
    this.router.navigate(['/subjects']);
  }
}
