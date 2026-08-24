import { Component } from '@angular/core';
import { ForallComponent } from "../../Components/forall/forall.component";
import { NavComponent } from "../../Components/nav/nav.component";
import { FooterComponent } from "../../Components/footer/footer.component";

@Component({
  selector: 'app-schoolcentres',
  imports: [ForallComponent, NavComponent, FooterComponent],
  templateUrl: './schoolcentres.component.html',
  styleUrl: './schoolcentres.component.scss'
})
export class SchoolcentresComponent {

}
