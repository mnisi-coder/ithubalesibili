import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForallComponent } from './forall.component';
import { provideRouter } from '@angular/router';

describe('ForallComponent', () => {
  let component: ForallComponent;
  let fixture: ComponentFixture<ForallComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForallComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForallComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
