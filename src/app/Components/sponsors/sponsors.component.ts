import { Component } from '@angular/core';

@Component({
  selector: 'app-sponsors',
  imports: [],
  templateUrl: './sponsors.component.html',
  styleUrl: './sponsors.component.scss'
})
export class SponsorsComponent {

  sendWhatsApp(){

    const phone = "27692047185"; // your number
    const url = `https://wa.me/${phone}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
