import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubjectsearchandcardsComponent } from './subjectsearchandcards.component';

describe('SubjectsearchandcardsComponent', () => {
  let component: SubjectsearchandcardsComponent;
  let fixture: ComponentFixture<SubjectsearchandcardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubjectsearchandcardsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubjectsearchandcardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
