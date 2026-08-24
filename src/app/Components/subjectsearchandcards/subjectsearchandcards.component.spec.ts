import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubjectsearchandcardsComponent } from './subjectsearchandcards.component';
import { provideRouter, Router } from '@angular/router';

describe('SubjectsearchandcardsComponent', () => {
  let component: SubjectsearchandcardsComponent;
  let fixture: ComponentFixture<SubjectsearchandcardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubjectsearchandcardsComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubjectsearchandcardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show subjects from the generated paper catalog', () => {
    expect(component.subjects.length).toBeGreaterThan(9);
    expect(component.subjects.every(subject => subject.totalDocuments > 0)).toBeTrue();
  });

  it('should paginate the complete subject directory', () => {
    expect(component.paginatedSubjects.length).toBe(component.pageSize);
    expect(component.totalPages).toBeGreaterThan(1);
    component.goToPage(2);
    expect(component.currentPage).toBe(2);
    expect(component.resultStart).toBe(component.pageSize + 1);
  });

  it('should find subjects using common learner terminology', () => {
    component.searchText = 'biology';
    component.onFiltersChanged();
    expect(component.filteredSubjects.map(subject => subject.name)).toContain('Life Sciences');

    component.searchText = 'CAT';
    expect(component.filteredSubjects.map(subject => subject.name)).toContain('Computer Applications Technology');

    component.searchText = 'IT';
    expect(component.filteredSubjects.map(subject => subject.name)).toEqual(['Information Technology']);
  });

  it('should combine category, year and language-level filters', () => {
    component.selectedCategory = 'languages';
    component.selectedYear = 2025;
    component.selectedLanguageLevel = 'HL';
    component.onFiltersChanged();

    expect(component.filteredSubjects.length).toBeGreaterThan(0);
    expect(component.filteredSubjects.every(subject => subject.name.endsWith(' HL'))).toBeTrue();
    expect(component.filteredSubjects.every(subject => subject.years.some(item => item.year === 2025))).toBeTrue();
  });

  it('should use the same card structure for every visible subject', () => {
    const cards = fixture.nativeElement.querySelectorAll('.subject-card');
    expect(cards.length).toBe(component.pageSize);
    expect(fixture.nativeElement.querySelectorAll('.subject-card img').length).toBe(0);
    expect(fixture.nativeElement.querySelectorAll('.subject-icon').length).toBe(cards.length);
  });

  it('should open the selected year directly when a year filter is active', () => {
    const router = TestBed.inject(Router);
    const navigate = spyOn(router, 'navigate');
    const accounting = component.subjects.find(subject => subject.name === 'Accounting');
    component.selectedYear = 2025;

    component.openSubject(accounting!);

    expect(navigate).toHaveBeenCalledWith(['/papers', 'Accounting', 2025]);
  });
});
