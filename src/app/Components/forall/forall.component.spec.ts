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

  it('searches across centre name, town, address and province', () => {
    component.searchTerm = 'Bethsaida Pretoria';
    expect(component.filteredSchools().map(school => school.slug)).toEqual([
      'Bethsaida Community Learning Centre'
    ]);

    component.searchTerm = 'Western Cape';
    expect(component.filteredSchools().length).toBeGreaterThan(0);
    expect(component.filteredSchools().every(school => school.province === 'Western Cape')).toBeTrue();
  });

  it('combines the province filter with search and resets all controls', () => {
    component.selectedProvince = 'Gauteng';
    component.searchTerm = 'Mamelodi';
    component.sortBy = 'location';

    expect(component.hasActiveFilters).toBeTrue();
    expect(component.filteredSchools().length).toBeGreaterThan(0);
    expect(component.filteredSchools().every(school => school.province === 'Gauteng')).toBeTrue();

    component.resetFilters();

    expect(component.hasActiveFilters).toBeFalse();
    expect(component.filteredSchools().length).toBe(component.schools.length);
  });
});
