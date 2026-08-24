import { Component } from '@angular/core';
import { NavComponent } from "../../Components/nav/nav.component";
import { LandingHomeComponent } from "../../Components/landing-home/landing-home.component";
import { AboutComponent } from "../../Components/about/about.component";
import { ServicesComponent } from "../../Components/services/services.component";
import { OfficialResourcesComponent } from "../../Components/official-resources/official-resources.component";
import { SponsorsComponent } from "../../Components/sponsors/sponsors.component";
import { ContactformComponent } from "../../Components/contactform/contactform.component";
import { FooterComponent } from "../../Components/footer/footer.component";


@Component({
  selector: 'app-home-page',
  imports: [NavComponent, LandingHomeComponent, ServicesComponent, OfficialResourcesComponent, AboutComponent, SponsorsComponent, ContactformComponent, FooterComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {

}
