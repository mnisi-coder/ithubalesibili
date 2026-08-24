import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
@Component({
  selector: 'app-nav',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss'
})
export class NavComponent {

  sidebarOpen = false;

  openLSide() {
    this.sidebarOpen = true;
  }

  toggleLSide() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  closeLSide() {
    this.sidebarOpen = false;
  }

  @HostListener('document:keydown.escape')
  closeOnEscape() {
    this.closeLSide();
  }

  @HostListener('window:resize')
  closeOnDesktopResize() {
    if (window.innerWidth >= 900) {
      this.closeLSide();
    }
  }
}
