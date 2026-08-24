import { Component } from '@angular/core';
import { NavComponent } from "../../Components/nav/nav.component";
import { FooterComponent } from "../../Components/footer/footer.component";
import { SubjectyearssearchandcardsComponent } from "../../Components/subjectyearssearchandcards/subjectyearssearchandcards.component";

@Component({
  selector: 'app-subjectyearspage',
  imports: [NavComponent, FooterComponent, SubjectyearssearchandcardsComponent],
  templateUrl: './subjectyearspage.component.html',
  styleUrl: './subjectyearspage.component.scss'
})
export class SubjectyearspageComponent {

}
