import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CentredetailsComponent } from './centredetails.component';
import { provideRouter } from '@angular/router';

describe('CentredetailsComponent', () => {
  let component: CentredetailsComponent;
  let fixture: ComponentFixture<CentredetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CentredetailsComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CentredetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
