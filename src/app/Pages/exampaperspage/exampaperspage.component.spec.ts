import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExampaperspageComponent } from './exampaperspage.component';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { PastPapersService } from '../../services/past-papers.service';

describe('ExampaperspageComponent', () => {
  let component: ExampaperspageComponent;
  let fixture: ComponentFixture<ExampaperspageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExampaperspageComponent],
      providers: [
        provideRouter([]),
        {
          provide: PastPapersService,
          useValue: {
            getPapers: () => of({
              meta: {
                schemaVersion: '1.0.0',
                subject: '',
                subjectSlug: '',
                year: 0,
                totalDocuments: 0,
                sourceName: 'South African Department of Basic Education',
                sourceUrl: 'https://www.education.gov.za/'
              },
              data: []
            })
          }
        }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExampaperspageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
