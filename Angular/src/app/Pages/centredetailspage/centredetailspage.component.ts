import { Component } from '@angular/core';
import { NavComponent } from "../../Components/nav/nav.component";
import { FooterComponent } from "../../Components/footer/footer.component";
import { CentredetailsComponent } from "../../Components/centredetails/centredetails.component";

@Component({
  selector: 'app-centredetailspage',
  imports: [NavComponent, FooterComponent, CentredetailsComponent],
  templateUrl: './centredetailspage.component.html',
  styleUrl: './centredetailspage.component.scss'
})
export class CentredetailspageComponent {

}
