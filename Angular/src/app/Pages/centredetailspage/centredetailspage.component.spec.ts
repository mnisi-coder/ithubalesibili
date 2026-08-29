import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CentredetailspageComponent } from './centredetailspage.component';
import { provideRouter } from '@angular/router';

describe('CentredetailspageComponent', () => {
  let component: CentredetailspageComponent;
  let fixture: ComponentFixture<CentredetailspageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CentredetailspageComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CentredetailspageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
