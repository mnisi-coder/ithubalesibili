import { Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SubjectOption, TutorFilters } from '../../models/tutor.model';

@Component({
  selector: 'app-tutor-filters',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './tutor-filters.component.html',
  styleUrl: './tutor-filters.component.scss'
})
export class TutorFiltersComponent implements OnChanges {
  private readonly fb = inject(FormBuilder);
  @Input() subjects: SubjectOption[] = [];
  @Input() filters: TutorFilters = {};
  @Output() filtersChange = new EventEmitter<TutorFilters>();

  drawerOpen = false;
  readonly provinces = ['Eastern Cape', 'Free State', 'Gauteng', 'KwaZulu-Natal', 'Limpopo', 'Mpumalanga', 'North West', 'Northern Cape', 'Western Cape'];
  readonly levels = ['Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12', 'Matric Rewrite', 'Matric Upgrade', 'Adult Education'];
  readonly form = this.fb.nonNullable.group({
    q: [''], subject: [''], province: [''], city: [''], area: [''], mode: [''], level: [''],
    minRate: [null as number | null], maxRate: [null as number | null], sort: ['newest']
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['filters']) {
      this.form.patchValue({
        q: this.filters.q ?? '', subject: this.filters.subject ?? '', province: this.filters.province ?? '',
        city: this.filters.city ?? '', area: this.filters.area ?? '', mode: this.filters.mode ?? '',
        level: this.filters.level ?? '', minRate: this.filters.minRate ?? null, maxRate: this.filters.maxRate ?? null,
        sort: this.filters.sort ?? 'newest'
      }, { emitEvent: false });
    }
  }

  apply(): void {
    this.filtersChange.emit(this.form.getRawValue());
    this.drawerOpen = false;
  }

  reset(): void {
    this.form.reset({ q: '', subject: '', province: '', city: '', area: '', mode: '', level: '', minRate: null, maxRate: null, sort: 'newest' });
    this.apply();
  }
}
