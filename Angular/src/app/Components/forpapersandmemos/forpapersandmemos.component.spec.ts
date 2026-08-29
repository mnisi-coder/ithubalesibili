import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForpapersandmemosComponent } from './forpapersandmemos.component';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

describe('ForpapersandmemosComponent', () => {
  let component: ForpapersandmemosComponent;
  let fixture: ComponentFixture<ForpapersandmemosComponent>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForpapersandmemosComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({ subjectName: 'Accounting', year: '2025' })
            }
          }
        }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForpapersandmemosComponent);
    component = fixture.componentInstance;
    httpTesting = TestBed.inject(HttpTestingController);
    fixture.detectChanges();

    httpTesting.expectOne('/api/past-papers/accounting/2025.json').flush({
      meta: {
        schemaVersion: '1.0.0',
        subject: 'Accounting',
        subjectSlug: 'accounting',
        year: 2025,
        totalDocuments: 0,
        sourceName: 'South African Department of Basic Education',
        sourceUrl: 'https://www.education.gov.za/'
      },
      data: []
    });
    fixture.detectChanges();
  });

  afterEach(() => httpTesting.verify());

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load the selected subject and year from the generated API', () => {
    expect(component.subjectName).toBe('Accounting');
    expect(component.year).toBe(2025);
    expect(component.loading).toBeFalse();
  });
});
