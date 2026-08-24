import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VIDEO_DATA } from '../../data/contenthubdata';

@Component({
  selector: 'app-allcontent',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './allcontent.component.html',
  styleUrl: './allcontent.component.scss'
})
export class AllcontentComponent implements OnInit {

  videos = VIDEO_DATA;
  filteredVideos = [...this.videos];

  // ===== FILTERS =====
  searchTerm = '';
  selectedSubject = '';
  selectedGrade = '';
  sortOption = '';

  subjects: string[] = [];
  grades: string[] = [];

  // ===== PAGINATION =====
  currentPage = 1;
  itemsPerPage = 10;

  ngOnInit() {
    this.subjects = [...new Set(this.videos.map(v => v.subject))];
    this.grades = [...new Set(this.videos.map(v => v.grade))];
    this.filterVideos();
  }

  // ===== FILTER =====
  filterVideos() {
    this.filteredVideos = this.videos.filter(v => {
      return (
        (v.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
         v.subject.toLowerCase().includes(this.searchTerm.toLowerCase())) &&
        (this.selectedSubject ? v.subject === this.selectedSubject : true) &&
        (this.selectedGrade ? v.grade === this.selectedGrade : true)
      );
    });

    this.sortVideos();
    this.currentPage = 1; // reset page
  }

  // ===== SORT =====
  sortVideos() {
    switch (this.sortOption) {
      case 'az':
        this.filteredVideos.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'za':
        this.filteredVideos.sort((a, b) => b.title.localeCompare(a.title));
        break;
    }
  }

  // ===== PAGINATION =====
  get paginatedVideos() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredVideos.slice(start, start + this.itemsPerPage);
  }

  get totalPages() {
    return Math.ceil(this.filteredVideos.length / this.itemsPerPage);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) this.currentPage++;
  }

  prevPage() {
    if (this.currentPage > 1) this.currentPage--;
  }
}