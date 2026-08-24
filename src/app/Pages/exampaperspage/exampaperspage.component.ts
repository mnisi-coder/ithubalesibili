import { Component } from '@angular/core';
import { NavComponent } from "../../Components/nav/nav.component";
import { ForpapersandmemosComponent } from "../../Components/forpapersandmemos/forpapersandmemos.component";
import { FooterComponent } from "../../Components/footer/footer.component";


@Component({
  selector: 'app-exampaperspage',
  imports: [NavComponent, ForpapersandmemosComponent, FooterComponent],
  templateUrl: './exampaperspage.component.html',
  styleUrl: './exampaperspage.component.scss'
})
export class ExampaperspageComponent {

}
