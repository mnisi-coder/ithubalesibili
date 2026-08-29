import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubjectyearssearchandcardsComponent } from './subjectyearssearchandcards.component';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';

describe('SubjectyearssearchandcardsComponent', () => {
  let component: SubjectyearssearchandcardsComponent;
  let fixture: ComponentFixture<SubjectyearssearchandcardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubjectyearssearchandcardsComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({ subjectName: 'Accounting' })
            }
          }
        }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubjectyearssearchandcardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should use the generated year summaries', () => {
    expect(component.subjectName).toBe('Accounting');
    expect(component.years.length).toBeGreaterThan(0);
    expect(component.years[0].documentCount).toBeGreaterThan(0);
  });

  it('should retain every available source year instead of limiting results to 2020 and later', () => {
    expect(component.latestYear).toBe(2025);
    expect(component.earliestYear).toBe(2008);
    expect(component.years.some(item => item.year < 2020)).toBeTrue();
    expect(component.years.some(item => item.year === 2019)).toBeTrue();
  });
});
