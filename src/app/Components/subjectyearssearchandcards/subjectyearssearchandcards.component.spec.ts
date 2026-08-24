import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubjectyearssearchandcardsComponent } from './subjectyearssearchandcards.component';
import { provideRouter } from '@angular/router';

describe('SubjectyearssearchandcardsComponent', () => {
  let component: SubjectyearssearchandcardsComponent;
  let fixture: ComponentFixture<SubjectyearssearchandcardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubjectyearssearchandcardsComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubjectyearssearchandcardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
