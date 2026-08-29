import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { schools } from '../../data/schools';

@Component({
  selector: 'app-centredetails',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './centredetails.component.html',
  styleUrl: './centredetails.component.scss'
})
export class CentredetailsComponent {

  school: any;

  constructor(
    private route: ActivatedRoute
  ) {}

  ngOnInit() {

    const slug =
      this.route.snapshot.paramMap.get('slug');

    this.school = schools.find(
      school => school.slug === slug
    );

  }

  getDirectionsUrl() {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(this.school.address)}`;
  }

  shareCentre() {

    if (navigator.share) {
  
      navigator.share({
        title: this.school.slug,
        text: 'Check out this Second Chance Centre',
        url: window.location.href
      });
  
    } else {
  
      navigator.clipboard.writeText(
        window.location.href
      );
  
      alert('Link copied to clipboard');
  
    }
  
  }

}
