import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PAST_PAPER_SUBJECTS, PastPaperSubjectSummary } from '../../data/past-paper-catalog';

type SubjectCategory = 'languages' | 'maths-sciences' | 'commerce' | 'humanities' | 'technology' | 'creative-services';
type SubjectSort = 'name' | 'documents' | 'years';

interface CategoryOption {
  value: 'all' | SubjectCategory;
  label: string;
}

@Component({
  selector: 'app-subjectsearchandcards',
  imports: [CommonModule, FormsModule],
  templateUrl: './subjectsearchandcards.component.html',
  styleUrl: './subjectsearchandcards.component.scss'
})
export class SubjectsearchandcardsComponent {
  readonly subjects = PAST_PAPER_SUBJECTS;
  readonly pageSize = 12;
  readonly categoryOptions: CategoryOption[] = [
    { value: 'all', label: 'All subject areas' },
    { value: 'languages', label: 'Languages' },
    { value: 'maths-sciences', label: 'Mathematics & sciences' },
    { value: 'commerce', label: 'Commerce' },
    { value: 'humanities', label: 'Humanities' },
    { value: 'technology', label: 'Technology' },
    { value: 'creative-services', label: 'Creative & service subjects' }
  ];
  readonly languageLevelOptions = [
    { value: 'all', label: 'All language levels' },
    { value: 'HL', label: 'Home Language (HL)' },
    { value: 'FAL', label: 'First Additional (FAL)' },
    { value: 'SAL', label: 'Second Additional (SAL)' }
  ];

  searchText = '';
  selectedCategory: 'all' | SubjectCategory = 'all';
  selectedYear: 'all' | number = 'all';
  selectedLanguageLevel = 'all';
  sortBy: SubjectSort = 'name';
  currentPage = 1;

  private readonly searchAliases: Record<string, string> = {
    accounting: 'bookkeeping finance commerce',
    'computer-applications-technology': 'cat computers digital applications',
    'engineering-graphics-and-design': 'egd technical drawing',
    'information-technology': 'it coding programming computers',
    'life-sciences': 'biology science',
    'mathematical-literacy': 'maths lit math literacy',
    mathematics: 'maths pure maths',
    'physical-sciences': 'physics chemistry science',
    geography: 'maps environment humanities',
    history: 'social sciences humanities'
  };

  constructor(
    private router: Router,
    @Inject(DOCUMENT) private document: Document
  ) {}

  get availableYears(): number[] {
    return [...new Set(this.subjects.flatMap(subject => subject.years.map(item => item.year)))]
      .sort((a, b) => b - a);
  }

  get filteredSubjects(): PastPaperSubjectSummary[] {
    const searchTerms = this.normalize(this.searchText).split(' ').filter(Boolean);
    return this.subjects
      .filter(subject => {
        const category = this.getCategory(subject);
        const matchesCategory = this.selectedCategory === 'all' || category === this.selectedCategory;
        const matchesYear = this.selectedYear === 'all' || subject.years.some(item => item.year === this.selectedYear);
        const matchesLevel = this.selectedLanguageLevel === 'all' || subject.name.endsWith(` ${this.selectedLanguageLevel}`);
        const searchable = this.getSearchableText(subject, category);
        const searchableWords = searchable.split(' ');
        const matchesSearch = searchTerms.every(term =>
          searchableWords.some(word => word === term || (term.length >= 3 && word.startsWith(term)))
        );
        return matchesCategory && matchesYear && matchesLevel && matchesSearch;
      })
      .sort((a, b) => this.compareSubjects(a, b));
  }

  get paginatedSubjects(): PastPaperSubjectSummary[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredSubjects.slice(start, start + this.pageSize);
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredSubjects.length / this.pageSize));
  }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, index) => index + 1);
  }

  get resultStart(): number {
    return this.filteredSubjects.length ? (this.currentPage - 1) * this.pageSize + 1 : 0;
  }

  get resultEnd(): number {
    return Math.min(this.currentPage * this.pageSize, this.filteredSubjects.length);
  }

  get hasActiveFilters(): boolean {
    return Boolean(this.searchText.trim())
      || this.selectedCategory !== 'all'
      || this.selectedYear !== 'all'
      || this.selectedLanguageLevel !== 'all'
      || this.sortBy !== 'name';
  }

  onFiltersChanged(): void {
    this.currentPage = 1;
  }

  clearFilters(): void {
    this.searchText = '';
    this.selectedCategory = 'all';
    this.selectedYear = 'all';
    this.selectedLanguageLevel = 'all';
    this.sortBy = 'name';
    this.currentPage = 1;
  }

  goToPage(page: number): void {
    const nextPage = Math.min(Math.max(page, 1), this.totalPages);
    if (nextPage === this.currentPage) return;
    this.currentPage = nextPage;
    setTimeout(() => this.document.getElementById('subject-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }

  getCategory(subject: PastPaperSubjectSummary): SubjectCategory {
    const name = subject.name;
    if (/\s(?:FAL|HL|SAL)$/.test(name) || name.startsWith('South African Sign Language')) return 'languages';
    if (/Mathemat|Science|Marine|Agricultural Science/.test(name)) return 'maths-sciences';
    if (/Accounting|Business Studies|Economics/.test(name)) return 'commerce';
    if (/Geography|History|Religion|Life Orientation/.test(name)) return 'humanities';
    if (/Technology|Computer|Information|Engineering|Technical|Agricultural Management/.test(name)) return 'technology';
    return 'creative-services';
  }

  getCategoryLabel(subject: PastPaperSubjectSummary): string {
    const category = this.getCategory(subject);
    return this.categoryOptions.find(option => option.value === category)?.label || 'Grade 12 subject';
  }

  getCategoryIcon(subject: PastPaperSubjectSummary): string {
    const icons: Record<SubjectCategory, string> = {
      languages: 'fa-language',
      'maths-sciences': 'fa-flask',
      commerce: 'fa-chart-column',
      humanities: 'fa-earth-africa',
      technology: 'fa-laptop-code',
      'creative-services': 'fa-palette'
    };
    return icons[this.getCategory(subject)];
  }

  getLatestYear(subject: PastPaperSubjectSummary): number {
    return Math.max(...subject.years.map(item => item.year));
  }

  trackBySubjectSlug(_: number, subject: PastPaperSubjectSummary): string {
    return subject.slug;
  }

  openSubject(subject: PastPaperSubjectSummary): void {
    if (this.selectedYear !== 'all' && subject.years.some(item => item.year === this.selectedYear)) {
      this.router.navigate(['/papers', subject.name, this.selectedYear]);
      return;
    }
    this.router.navigate(['/subject', subject.name]);
  }

  private getSearchableText(subject: PastPaperSubjectSummary, category: SubjectCategory): string {
    const levelAliases = subject.name.endsWith(' HL')
      ? 'home language'
      : subject.name.endsWith(' FAL')
        ? 'first additional language'
        : subject.name.endsWith(' SAL')
          ? 'second additional language'
          : '';
    const categoryLabel = this.categoryOptions.find(option => option.value === category)?.label || '';
    return this.normalize(`${subject.name} ${categoryLabel} ${levelAliases} ${this.searchAliases[subject.slug] || ''}`);
  }

  private normalize(value: string): string {
    return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  }

  private compareSubjects(a: PastPaperSubjectSummary, b: PastPaperSubjectSummary): number {
    if (this.sortBy === 'documents') return b.totalDocuments - a.totalDocuments || a.name.localeCompare(b.name);
    if (this.sortBy === 'years') return b.availableYears - a.availableYears || a.name.localeCompare(b.name);
    return a.name.localeCompare(b.name);
  }
}
