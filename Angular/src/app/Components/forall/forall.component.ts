import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { schools } from '../../data/schools';

@Component({
  selector: 'app-forall',
  imports: [ FormsModule , CommonModule,RouterModule ],
  templateUrl: './forall.component.html',
  styleUrl: './forall.component.scss'
})
export class ForallComponent {

  searchTerm: string = '';
  selectedProvince: string = '';
  sortBy: string = 'slug';
  

  schools = schools;

  readonly provinces = [...new Set(this.schools.map(school => school.province))].sort();

  get hasActiveFilters(): boolean {
    return Boolean(this.searchTerm.trim()) || Boolean(this.selectedProvince) || this.sortBy !== 'slug';
  }

  resetFilters() {
    this.searchTerm = '';
    this.selectedProvince = '';
    this.sortBy = 'slug';
  }

  getDirectionsUrl(address: string) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  }

  trackBySchoolSlug(_: number, school: { slug: string }): string {
    return school.slug;
  }
  
  filteredSchools() {
    const terms = this.searchTerm.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let filtered = this.schools.filter(school => {
      const searchable = `${school.slug} ${school.location} ${school.address} ${school.province}`.toLowerCase();
      return terms.every(term => searchable.includes(term));
    });

    if (this.selectedProvince) {
      filtered = filtered.filter(
        school => school.province === this.selectedProvince
      );
    }

    if (this.sortBy === 'slug') {
      filtered = [...filtered].sort((a, b) =>
        a.slug.localeCompare(b.slug)
      );
    }

    if (this.sortBy === 'location') {
      filtered = [...filtered].sort((a, b) =>
        a.location.localeCompare(b.location)
      );
    }

    return filtered;
  }
}
