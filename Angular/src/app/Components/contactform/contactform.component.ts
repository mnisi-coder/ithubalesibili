import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-contactform',
  imports: [FormsModule  ,CommonModule ],
  templateUrl: './contactform.component.html',
  styleUrl: './contactform.component.scss'
})
export class ContactformComponent {

  name: string = '';
  email: string = '';
  location: string = '';
  message: string = '';

  sendWhatsApp(){

    const phone = "27692047185"; // your number

    const text =
`Hello, my name is ${this.name}
Email: ${this.email}
Location: ${this.location}

Message:
${this.message}`;

    const encodedText = encodeURIComponent(text);

    const url = `https://wa.me/${phone}?text=${encodedText}`;

    window.open(url, '_blank', 'noopener,noreferrer');

  }

}
