import { Component, Input } from '@angular/core';
import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PublicTutor } from '../../Models/tutor.model';

@Component({
  selector: 'app-tutor-card',
  standalone: true,
  imports: [CurrencyPipe, NgOptimizedImage, RouterLink],
  templateUrl: './tutor-card.component.html',
  styleUrl: './tutor-card.component.scss'
})
export class TutorCardComponent {
  @Input({ required: true }) tutor!: PublicTutor;
  imageFailed = false;

  get initials(): string {
    return this.tutor.displayName.split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
  }

  get location(): string {
    return [this.tutor.area, this.tutor.city, this.tutor.province].filter(Boolean).join(', ');
  }

  get lessonMode(): string {
    if (this.tutor.offersOnline && this.tutor.offersInPerson) return 'Online & in person';
    if (this.tutor.offersOnline) return 'Online';
    return 'In person';
  }
}
