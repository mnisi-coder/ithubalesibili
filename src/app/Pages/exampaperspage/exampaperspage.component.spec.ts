import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExampaperspageComponent } from './exampaperspage.component';
import { provideRouter } from '@angular/router';

describe('ExampaperspageComponent', () => {
  let component: ExampaperspageComponent;
  let fixture: ComponentFixture<ExampaperspageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExampaperspageComponent],
      providers: [provideRouter([])]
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
