import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SchoolcentresComponent } from './schoolcentres.component';
import { provideRouter } from '@angular/router';

describe('SchoolcentresComponent', () => {
  let component: SchoolcentresComponent;
  let fixture: ComponentFixture<SchoolcentresComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SchoolcentresComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SchoolcentresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
