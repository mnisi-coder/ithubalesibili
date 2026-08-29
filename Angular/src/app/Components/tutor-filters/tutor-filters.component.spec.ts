import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TutorFiltersComponent } from './tutor-filters.component';

describe('TutorFiltersComponent', () => {
  let fixture: ComponentFixture<TutorFiltersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TutorFiltersComponent] }).compileComponents();
    fixture = TestBed.createComponent(TutorFiltersComponent);
    fixture.componentInstance.filters = { subject: 'mathematics', province: 'gauteng', mode: 'online' };
    fixture.componentInstance.ngOnChanges({ filters: { currentValue: fixture.componentInstance.filters, previousValue: {}, firstChange: true, isFirstChange: () => true } });
    fixture.detectChanges();
  });

  it('restores URL-derived filters into the form', () => {
    expect(fixture.componentInstance.form.value).toEqual(jasmine.objectContaining({ subject: 'mathematics', province: 'gauteng', mode: 'online' }));
  });

  it('emits the selected filters', () => {
    const emit = spyOn(fixture.componentInstance.filtersChange, 'emit');
    fixture.componentInstance.apply();
    expect(emit).toHaveBeenCalledWith(jasmine.objectContaining({ subject: 'mathematics', mode: 'online' }));
  });
});
