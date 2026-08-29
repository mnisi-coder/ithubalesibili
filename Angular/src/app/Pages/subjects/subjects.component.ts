import { Component } from '@angular/core';
import { NavComponent } from "../../Components/nav/nav.component";
import { FooterComponent } from "../../Components/footer/footer.component";
import { SubjectsearchandcardsComponent } from "../../Components/subjectsearchandcards/subjectsearchandcards.component";

@Component({
  selector: 'app-subjects',
  imports: [NavComponent, FooterComponent, SubjectsearchandcardsComponent],
  templateUrl: './subjects.component.html',
  styleUrl: './subjects.component.scss'
})
export class SubjectsComponent {

}
