import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubjectyearspageComponent } from './subjectyearspage.component';
import { provideRouter } from '@angular/router';

describe('SubjectyearspageComponent', () => {
  let component: SubjectyearspageComponent;
  let fixture: ComponentFixture<SubjectyearspageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubjectyearspageComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubjectyearspageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
