import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForpapersandmemosComponent } from './forpapersandmemos.component';
import { provideRouter } from '@angular/router';

describe('ForpapersandmemosComponent', () => {
  let component: ForpapersandmemosComponent;
  let fixture: ComponentFixture<ForpapersandmemosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForpapersandmemosComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForpapersandmemosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
