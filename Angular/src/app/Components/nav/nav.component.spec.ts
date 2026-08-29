import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavComponent } from './nav.component';
import { provideRouter } from '@angular/router';

describe('NavComponent', () => {
  let component: NavComponent;
  let fixture: ComponentFixture<NavComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('opens and closes the mobile navigation from the menu button', () => {
    const menuButton: HTMLButtonElement = fixture.nativeElement.querySelector('.menu-button');

    menuButton.click();
    fixture.detectChanges();

    expect(component.sidebarOpen).toBeTrue();
    expect(menuButton.getAttribute('aria-expanded')).toBe('true');
    expect(menuButton.getAttribute('aria-label')).toBe('Close navigation menu');
    expect(fixture.nativeElement.querySelector('.mobile-nav').classList).toContain('open');

    menuButton.click();
    fixture.detectChanges();

    expect(component.sidebarOpen).toBeFalse();
    expect(menuButton.getAttribute('aria-expanded')).toBe('false');
  });

  it('closes the mobile navigation when Escape is pressed', () => {
    component.openLSide();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    expect(component.sidebarOpen).toBeFalse();
  });
});
