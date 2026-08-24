import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfficialResourcesComponent } from './official-resources.component';

describe('OfficialResourcesComponent', () => {
  let component: OfficialResourcesComponent;
  let fixture: ComponentFixture<OfficialResourcesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfficialResourcesComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(OfficialResourcesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should only link to the official DBE domain', () => {
    const urls = [component.programmeUrl, ...component.resources.map(resource => resource.url)];

    expect(urls.every(url => new URL(url).hostname === 'www.education.gov.za')).toBeTrue();
  });
});
