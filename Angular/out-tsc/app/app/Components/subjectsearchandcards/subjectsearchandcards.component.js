import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PAST_PAPER_SUBJECTS } from '../../data/past-paper-catalog';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
import * as i2 from "@angular/common";
import * as i3 from "@angular/forms";
function SubjectsearchandcardsComponent_button_15_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 19);
    i0.ɵɵlistener("click", function SubjectsearchandcardsComponent_button_15_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); ctx_r1.searchText = ""; return i0.ɵɵresetView(ctx_r1.onFiltersChanged()); });
    i0.ɵɵelement(1, "i", 20);
    i0.ɵɵelementEnd();
} }
function SubjectsearchandcardsComponent_option_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 12);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const option_r3 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", option_r3.value);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(option_r3.label);
} }
function SubjectsearchandcardsComponent_option_30_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 12);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const year_r4 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", year_r4);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(year_r4);
} }
function SubjectsearchandcardsComponent_option_35_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 12);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const option_r5 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", option_r5.value);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(option_r5.label);
} }
function SubjectsearchandcardsComponent_strong_48_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "strong");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate3("Showing ", ctx_r1.resultStart, "\u2013", ctx_r1.resultEnd, " of ", ctx_r1.filteredSubjects.length, " subjects");
} }
function SubjectsearchandcardsComponent_strong_49_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "strong");
    i0.ɵɵtext(1, "No matching subjects");
    i0.ɵɵelementEnd();
} }
function SubjectsearchandcardsComponent_span_50_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Filtered from ", ctx_r1.subjects.length, " official subjects");
} }
function SubjectsearchandcardsComponent_span_51_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "All subjects from the prepared DBE directory");
    i0.ɵɵelementEnd();
} }
function SubjectsearchandcardsComponent_button_52_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 21);
    i0.ɵɵlistener("click", function SubjectsearchandcardsComponent_button_52_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.clearFilters()); });
    i0.ɵɵelement(1, "i", 22);
    i0.ɵɵtext(2, " Reset filters ");
    i0.ɵɵelementEnd();
} }
function SubjectsearchandcardsComponent_section_53_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 25);
    i0.ɵɵlistener("click", function SubjectsearchandcardsComponent_section_53_button_1_Template_button_click_0_listener() { const subject_r8 = i0.ɵɵrestoreView(_r7).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.openSubject(subject_r8)); });
    i0.ɵɵelementStart(1, "span", 26)(2, "span", 27);
    i0.ɵɵelement(3, "i", 28);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "span", 29);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "span", 30);
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "span", 31);
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "span", 32)(11, "span")(12, "strong");
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(14, " documents");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "span")(16, "strong");
    i0.ɵɵtext(17);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(18, " latest year");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "span", 33);
    i0.ɵɵtext(20);
    i0.ɵɵelement(21, "i", 34);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const subject_r8 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵattribute("aria-label", "Open " + subject_r8.name + " examination resources");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngClass", "category-" + ctx_r1.getCategory(subject_r8));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngClass", ctx_r1.getCategoryIcon(subject_r8));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", subject_r8.availableYears, " ", subject_r8.availableYears === 1 ? "year" : "years", "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(subject_r8.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.getCategoryLabel(subject_r8));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(subject_r8.totalDocuments);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.getLatestYear(subject_r8));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.selectedYear === "all" ? "Choose available year" : "Open " + ctx_r1.selectedYear + " papers", " ");
} }
function SubjectsearchandcardsComponent_section_53_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 23);
    i0.ɵɵtemplate(1, SubjectsearchandcardsComponent_section_53_button_1_Template, 22, 10, "button", 24);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r1.paginatedSubjects)("ngForTrackBy", ctx_r1.trackBySubjectSlug);
} }
function SubjectsearchandcardsComponent_nav_54_button_6_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 21);
    i0.ɵɵlistener("click", function SubjectsearchandcardsComponent_nav_54_button_6_Template_button_click_0_listener() { const page_r11 = i0.ɵɵrestoreView(_r10).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.goToPage(page_r11)); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const page_r11 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵclassProp("active", page_r11 === ctx_r1.currentPage);
    i0.ɵɵattribute("aria-current", page_r11 === ctx_r1.currentPage ? "page" : null)("aria-label", "Go to subject page " + page_r11);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(page_r11);
} }
function SubjectsearchandcardsComponent_nav_54_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "nav", 35)(1, "button", 36);
    i0.ɵɵlistener("click", function SubjectsearchandcardsComponent_nav_54_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r9); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.goToPage(ctx_r1.currentPage - 1)); });
    i0.ɵɵelement(2, "i", 37);
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4, "Previous");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "div", 38);
    i0.ɵɵtemplate(6, SubjectsearchandcardsComponent_nav_54_button_6_Template, 2, 5, "button", 39);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "button", 36);
    i0.ɵɵlistener("click", function SubjectsearchandcardsComponent_nav_54_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r9); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.goToPage(ctx_r1.currentPage + 1)); });
    i0.ɵɵelementStart(8, "span");
    i0.ɵɵtext(9, "Next");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(10, "i", 40);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.currentPage === 1);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("ngForOf", ctx_r1.pageNumbers);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.currentPage === ctx_r1.totalPages);
} }
function SubjectsearchandcardsComponent_section_55_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 41);
    i0.ɵɵelement(1, "i", 6);
    i0.ɵɵelementStart(2, "h2");
    i0.ɵɵtext(3, "No subjects match those filters");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5, "Check the spelling, choose another year or remove one of the filters.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 21);
    i0.ɵɵlistener("click", function SubjectsearchandcardsComponent_section_55_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r12); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.clearFilters()); });
    i0.ɵɵtext(7, "Show all subjects");
    i0.ɵɵelementEnd()();
} }
export class SubjectsearchandcardsComponent {
    router;
    document;
    subjects = PAST_PAPER_SUBJECTS;
    pageSize = 12;
    categoryOptions = [
        { value: 'all', label: 'All subject areas' },
        { value: 'languages', label: 'Languages' },
        { value: 'maths-sciences', label: 'Mathematics & sciences' },
        { value: 'commerce', label: 'Commerce' },
        { value: 'humanities', label: 'Humanities' },
        { value: 'technology', label: 'Technology' },
        { value: 'creative-services', label: 'Creative & service subjects' }
    ];
    languageLevelOptions = [
        { value: 'all', label: 'All language levels' },
        { value: 'HL', label: 'Home Language (HL)' },
        { value: 'FAL', label: 'First Additional (FAL)' },
        { value: 'SAL', label: 'Second Additional (SAL)' }
    ];
    searchText = '';
    selectedCategory = 'all';
    selectedYear = 'all';
    selectedLanguageLevel = 'all';
    sortBy = 'name';
    currentPage = 1;
    searchAliases = {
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
    constructor(router, document) {
        this.router = router;
        this.document = document;
    }
    get availableYears() {
        return [...new Set(this.subjects.flatMap(subject => subject.years.map(item => item.year)))]
            .sort((a, b) => b - a);
    }
    get filteredSubjects() {
        const searchTerms = this.normalize(this.searchText).split(' ').filter(Boolean);
        return this.subjects
            .filter(subject => {
            const category = this.getCategory(subject);
            const matchesCategory = this.selectedCategory === 'all' || category === this.selectedCategory;
            const matchesYear = this.selectedYear === 'all' || subject.years.some(item => item.year === this.selectedYear);
            const matchesLevel = this.selectedLanguageLevel === 'all' || subject.name.endsWith(` ${this.selectedLanguageLevel}`);
            const searchable = this.getSearchableText(subject, category);
            const searchableWords = searchable.split(' ');
            const matchesSearch = searchTerms.every(term => searchableWords.some(word => word === term || (term.length >= 3 && word.startsWith(term))));
            return matchesCategory && matchesYear && matchesLevel && matchesSearch;
        })
            .sort((a, b) => this.compareSubjects(a, b));
    }
    get paginatedSubjects() {
        const start = (this.currentPage - 1) * this.pageSize;
        return this.filteredSubjects.slice(start, start + this.pageSize);
    }
    get totalPages() {
        return Math.max(1, Math.ceil(this.filteredSubjects.length / this.pageSize));
    }
    get pageNumbers() {
        return Array.from({ length: this.totalPages }, (_, index) => index + 1);
    }
    get resultStart() {
        return this.filteredSubjects.length ? (this.currentPage - 1) * this.pageSize + 1 : 0;
    }
    get resultEnd() {
        return Math.min(this.currentPage * this.pageSize, this.filteredSubjects.length);
    }
    get hasActiveFilters() {
        return Boolean(this.searchText.trim())
            || this.selectedCategory !== 'all'
            || this.selectedYear !== 'all'
            || this.selectedLanguageLevel !== 'all'
            || this.sortBy !== 'name';
    }
    onFiltersChanged() {
        this.currentPage = 1;
    }
    clearFilters() {
        this.searchText = '';
        this.selectedCategory = 'all';
        this.selectedYear = 'all';
        this.selectedLanguageLevel = 'all';
        this.sortBy = 'name';
        this.currentPage = 1;
    }
    goToPage(page) {
        const nextPage = Math.min(Math.max(page, 1), this.totalPages);
        if (nextPage === this.currentPage)
            return;
        this.currentPage = nextPage;
        setTimeout(() => this.document.getElementById('subject-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }
    getCategory(subject) {
        const name = subject.name;
        if (/\s(?:FAL|HL|SAL)$/.test(name) || name.startsWith('South African Sign Language'))
            return 'languages';
        if (/Mathemat|Science|Marine|Agricultural Science/.test(name))
            return 'maths-sciences';
        if (/Accounting|Business Studies|Economics/.test(name))
            return 'commerce';
        if (/Geography|History|Religion|Life Orientation/.test(name))
            return 'humanities';
        if (/Technology|Computer|Information|Engineering|Technical|Agricultural Management/.test(name))
            return 'technology';
        return 'creative-services';
    }
    getCategoryLabel(subject) {
        const category = this.getCategory(subject);
        return this.categoryOptions.find(option => option.value === category)?.label || 'Grade 12 subject';
    }
    getCategoryIcon(subject) {
        const icons = {
            languages: 'fa-language',
            'maths-sciences': 'fa-flask',
            commerce: 'fa-chart-column',
            humanities: 'fa-earth-africa',
            technology: 'fa-laptop-code',
            'creative-services': 'fa-palette'
        };
        return icons[this.getCategory(subject)];
    }
    getLatestYear(subject) {
        return Math.max(...subject.years.map(item => item.year));
    }
    trackBySubjectSlug(_, subject) {
        return subject.slug;
    }
    openSubject(subject) {
        if (this.selectedYear !== 'all' && subject.years.some(item => item.year === this.selectedYear)) {
            this.router.navigate(['/papers', subject.name, this.selectedYear]);
            return;
        }
        this.router.navigate(['/subject', subject.name]);
    }
    getSearchableText(subject, category) {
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
    normalize(value) {
        return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    }
    compareSubjects(a, b) {
        if (this.sortBy === 'documents')
            return b.totalDocuments - a.totalDocuments || a.name.localeCompare(b.name);
        if (this.sortBy === 'years')
            return b.availableYears - a.availableYears || a.name.localeCompare(b.name);
        return a.name.localeCompare(b.name);
    }
    static ɵfac = function SubjectsearchandcardsComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SubjectsearchandcardsComponent)(i0.ɵɵdirectiveInject(i1.Router), i0.ɵɵdirectiveInject(DOCUMENT)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SubjectsearchandcardsComponent, selectors: [["app-subjectsearchandcards"]], decls: 56, vars: 21, consts: [[1, "subjects-page", "directory-page"], [1, "page-header"], ["aria-label", "Find and filter exam subjects", 1, "directory-tools", "directory-controls"], [1, "search-field"], ["for", "subject-search"], [1, "input-wrap"], ["aria-hidden", "true", 1, "fa-solid", "fa-magnifying-glass"], ["id", "subject-search", "type", "search", "placeholder", "Try maths, biology, CAT, EGD or English HL", 3, "ngModelChange", "ngModel"], ["type", "button", "aria-label", "Clear subject search", 3, "click", 4, "ngIf"], [1, "filter-grid", "directory-filter-grid"], [3, "ngModelChange", "ngModel"], [3, "ngValue", 4, "ngFor", "ngForOf"], [3, "ngValue"], ["id", "subject-results", "aria-live", "polite", 1, "results-toolbar"], [4, "ngIf"], ["type", "button", 3, "click", 4, "ngIf"], ["class", "subject-grid", "aria-label", "Available Grade 12 subjects", 4, "ngIf"], ["class", "pagination", "aria-label", "Subject pages", 4, "ngIf"], ["class", "empty-state", 4, "ngIf"], ["type", "button", "aria-label", "Clear subject search", 3, "click"], ["aria-hidden", "true", 1, "fa-solid", "fa-xmark"], ["type", "button", 3, "click"], ["aria-hidden", "true", 1, "fa-solid", "fa-rotate-left"], ["aria-label", "Available Grade 12 subjects", 1, "subject-grid"], ["class", "subject-card", "type", "button", 3, "click", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["type", "button", 1, "subject-card", 3, "click"], [1, "card-topline"], [1, "subject-icon", 3, "ngClass"], ["aria-hidden", "true", 1, "fa-solid", 3, "ngClass"], [1, "year-badge"], [1, "subject-name"], [1, "category-name"], [1, "card-details"], [1, "card-action"], ["aria-hidden", "true", 1, "fa-solid", "fa-arrow-right"], ["aria-label", "Subject pages", 1, "pagination"], ["type", "button", 1, "page-step", 3, "click", "disabled"], ["aria-hidden", "true", 1, "fa-solid", "fa-chevron-left"], [1, "page-numbers"], ["type", "button", 3, "active", "click", 4, "ngFor", "ngForOf"], ["aria-hidden", "true", 1, "fa-solid", "fa-chevron-right"], [1, "empty-state"]], template: function SubjectsearchandcardsComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main", 0)(1, "header", 1)(2, "span");
            i0.ɵɵtext(3, "Grade 12 resources");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "h1");
            i0.ɵɵtext(5, "Find your exam subject");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "p");
            i0.ɵɵtext(7, "Search all official DBE subjects by name, learner terminology, subject area, language level or examination year.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(8, "section", 2)(9, "div", 3)(10, "label", 4);
            i0.ɵɵtext(11, "Search subjects");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "div", 5);
            i0.ɵɵelement(13, "i", 6);
            i0.ɵɵelementStart(14, "input", 7);
            i0.ɵɵtwoWayListener("ngModelChange", function SubjectsearchandcardsComponent_Template_input_ngModelChange_14_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.searchText, $event) || (ctx.searchText = $event); return $event; });
            i0.ɵɵlistener("ngModelChange", function SubjectsearchandcardsComponent_Template_input_ngModelChange_14_listener() { return ctx.onFiltersChanged(); });
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(15, SubjectsearchandcardsComponent_button_15_Template, 2, 0, "button", 8);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "small");
            i0.ɵɵtext(17, "Search understands common terms such as \u201Cmaths\u201D, \u201Cbiology\u201D, \u201CCAT\u201D and \u201Chome language\u201D.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(18, "div", 9)(19, "label")(20, "span");
            i0.ɵɵtext(21, "Subject area");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(22, "select", 10);
            i0.ɵɵtwoWayListener("ngModelChange", function SubjectsearchandcardsComponent_Template_select_ngModelChange_22_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.selectedCategory, $event) || (ctx.selectedCategory = $event); return $event; });
            i0.ɵɵlistener("ngModelChange", function SubjectsearchandcardsComponent_Template_select_ngModelChange_22_listener() { return ctx.onFiltersChanged(); });
            i0.ɵɵtemplate(23, SubjectsearchandcardsComponent_option_23_Template, 2, 2, "option", 11);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(24, "label")(25, "span");
            i0.ɵɵtext(26, "Exam year");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(27, "select", 10);
            i0.ɵɵtwoWayListener("ngModelChange", function SubjectsearchandcardsComponent_Template_select_ngModelChange_27_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.selectedYear, $event) || (ctx.selectedYear = $event); return $event; });
            i0.ɵɵlistener("ngModelChange", function SubjectsearchandcardsComponent_Template_select_ngModelChange_27_listener() { return ctx.onFiltersChanged(); });
            i0.ɵɵelementStart(28, "option", 12);
            i0.ɵɵtext(29, "All available years");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(30, SubjectsearchandcardsComponent_option_30_Template, 2, 2, "option", 11);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(31, "label")(32, "span");
            i0.ɵɵtext(33, "Language level");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(34, "select", 10);
            i0.ɵɵtwoWayListener("ngModelChange", function SubjectsearchandcardsComponent_Template_select_ngModelChange_34_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.selectedLanguageLevel, $event) || (ctx.selectedLanguageLevel = $event); return $event; });
            i0.ɵɵlistener("ngModelChange", function SubjectsearchandcardsComponent_Template_select_ngModelChange_34_listener() { return ctx.onFiltersChanged(); });
            i0.ɵɵtemplate(35, SubjectsearchandcardsComponent_option_35_Template, 2, 2, "option", 11);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(36, "label")(37, "span");
            i0.ɵɵtext(38, "Sort subjects");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(39, "select", 10);
            i0.ɵɵtwoWayListener("ngModelChange", function SubjectsearchandcardsComponent_Template_select_ngModelChange_39_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.sortBy, $event) || (ctx.sortBy = $event); return $event; });
            i0.ɵɵlistener("ngModelChange", function SubjectsearchandcardsComponent_Template_select_ngModelChange_39_listener() { return ctx.onFiltersChanged(); });
            i0.ɵɵelementStart(40, "option", 12);
            i0.ɵɵtext(41, "A\u2013Z");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(42, "option", 12);
            i0.ɵɵtext(43, "Most documents");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(44, "option", 12);
            i0.ɵɵtext(45, "Most available years");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(46, "section", 13)(47, "div");
            i0.ɵɵtemplate(48, SubjectsearchandcardsComponent_strong_48_Template, 2, 3, "strong", 14)(49, SubjectsearchandcardsComponent_strong_49_Template, 2, 0, "strong", 14)(50, SubjectsearchandcardsComponent_span_50_Template, 2, 1, "span", 14)(51, SubjectsearchandcardsComponent_span_51_Template, 2, 0, "span", 14);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(52, SubjectsearchandcardsComponent_button_52_Template, 3, 0, "button", 15);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(53, SubjectsearchandcardsComponent_section_53_Template, 2, 2, "section", 16)(54, SubjectsearchandcardsComponent_nav_54_Template, 11, 3, "nav", 17)(55, SubjectsearchandcardsComponent_section_55_Template, 8, 0, "section", 18);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(14);
            i0.ɵɵtwoWayProperty("ngModel", ctx.searchText);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.searchText);
            i0.ɵɵadvance(7);
            i0.ɵɵtwoWayProperty("ngModel", ctx.selectedCategory);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.categoryOptions);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.selectedYear);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngValue", "all");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngForOf", ctx.availableYears);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.selectedLanguageLevel);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.languageLevelOptions);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.sortBy);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngValue", "name");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngValue", "documents");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngValue", "years");
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("ngIf", ctx.filteredSubjects.length);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.filteredSubjects.length);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.hasActiveFilters);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.hasActiveFilters);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.hasActiveFilters);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.paginatedSubjects.length);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.totalPages > 1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.paginatedSubjects.length);
        } }, dependencies: [CommonModule, i2.NgClass, i2.NgForOf, i2.NgIf, FormsModule, i3.NgSelectOption, i3.ɵNgSelectMultipleOption, i3.DefaultValueAccessor, i3.SelectControlValueAccessor, i3.NgControlStatus, i3.NgModel], styles: [".subject-grid[_ngcontent-%COMP%], \n.pagination[_ngcontent-%COMP%], \n.empty-state[_ngcontent-%COMP%] {\n  width: min(calc(100% - var(--layout-gutter)), var(--content-width));\n  margin-inline: auto;\n}\n\n.filter-grid[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n}\n\n.subject-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 18px;\n}\n\n.subject-card[_ngcontent-%COMP%] {\n  min-height: 250px;\n  padding: 22px;\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-card);\n  color: inherit;\n  text-align: left;\n  background: #fff;\n  box-shadow: var(--shadow-card);\n  cursor: pointer;\n  transition: transform .2s ease, border-color .2s ease, box-shadow .2s ease;\n}\n\n.subject-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  border-color: #a8ccdf;\n  box-shadow: var(--shadow-card-hover);\n}\n\n.card-topline[_ngcontent-%COMP%], \n.card-details[_ngcontent-%COMP%], \n.card-action[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n\n.card-topline[_ngcontent-%COMP%] {\n  justify-content: space-between;\n  gap: 12px;\n}\n\n.subject-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 12px;\n  color: var(--color-primary);\n  background: var(--color-primary-soft);\n  font-size: 17px;\n}\n\n.category-commerce[_ngcontent-%COMP%] { color: #8d541d; background: #fff0df; }\n.category-humanities[_ngcontent-%COMP%] { color: #72508d; background: #f3eafa; }\n.category-technology[_ngcontent-%COMP%] { color: #176b64; background: #e3f5f2; }\n.category-languages[_ngcontent-%COMP%] { color: #9b3d5b; background: #fae8ee; }\n.category-creative-services[_ngcontent-%COMP%] { color: #a04e32; background: #fcebe4; }\n\n.year-badge[_ngcontent-%COMP%] {\n  padding: 6px 9px;\n  border-radius: 999px;\n  color: #526778;\n  background: #f1f5f8;\n  font-size: 9px;\n  font-weight: 800;\n}\n\n.subject-name[_ngcontent-%COMP%] {\n  margin-top: 19px;\n  display: block;\n  color: var(--color-navy);\n  font-size: 18px;\n  font-weight: 800;\n  line-height: 1.3;\n}\n\n.category-name[_ngcontent-%COMP%] {\n  margin-top: 5px;\n  display: block;\n  color: var(--color-muted);\n  font-size: 10px;\n}\n\n.card-details[_ngcontent-%COMP%] {\n  margin-top: 18px;\n  gap: 18px;\n  color: var(--color-muted);\n  font-size: 9px;\n}\n\n.card-details[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 2px;\n}\n\n.card-details[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-navy);\n  font-size: 12px;\n}\n\n.card-action[_ngcontent-%COMP%] {\n  margin-top: auto;\n  padding-top: 18px;\n  justify-content: space-between;\n  border-top: 1px solid var(--color-border);\n  color: var(--color-primary);\n  font-size: 11px;\n  font-weight: 800;\n}\n\n.pagination[_ngcontent-%COMP%] {\n  margin-top: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n}\n\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  min-width: 42px;\n  height: 42px;\n  padding: 0 12px;\n  border: 1px solid var(--color-border);\n  border-radius: 9px;\n  color: var(--color-navy);\n  background: #fff;\n  font-size: 11px;\n  font-weight: 800;\n  cursor: pointer;\n}\n\n.pagination[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  border-color: var(--color-primary);\n  color: #fff;\n  background: var(--color-primary);\n}\n\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  opacity: .45;\n  cursor: not-allowed;\n}\n\n.page-numbers[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 7px;\n}\n\n.page-step[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n}\n\n.empty-state[_ngcontent-%COMP%] {\n  padding: 64px 20px;\n  text-align: center;\n  border: 1px dashed #bdc9d3;\n  border-radius: var(--radius-card);\n  background: #fff;\n}\n\n.empty-state[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%] { color: #9dabb7; font-size: 38px; }\n.empty-state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin: 14px 0 7px; color: var(--color-navy); }\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 0 0 18px; color: var(--color-muted); }\n.empty-state[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  min-height: var(--control-height);\n  padding: 10px 17px;\n  border: 0;\n  border-radius: 9px;\n  color: #fff;\n  background: var(--color-primary);\n  font-weight: 800;\n  cursor: pointer;\n}\n\n@media (max-width: 900px) {\n  .filter-grid[_ngcontent-%COMP%] { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  .subject-grid[_ngcontent-%COMP%] { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n}\n\n@media (max-width: 600px) {\n  .subject-grid[_ngcontent-%COMP%], \n   .pagination[_ngcontent-%COMP%], \n   .empty-state[_ngcontent-%COMP%] { width: min(calc(100% - var(--layout-gutter-mobile)), var(--content-width)); }\n  .filter-grid[_ngcontent-%COMP%] { grid-template-columns: 1fr; gap: 12px; }\n  .subject-grid[_ngcontent-%COMP%] { grid-template-columns: 1fr; gap: 13px; }\n  .subject-card[_ngcontent-%COMP%] { min-height: 226px; padding: 19px; }\n  .pagination[_ngcontent-%COMP%] { gap: 7px; }\n  .pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-width: 38px; height: 40px; padding: 0 9px; }\n  .page-step[_ngcontent-%COMP%] { flex: 0 0 40px; }\n  .page-step[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { display: none; }\n  .page-numbers[_ngcontent-%COMP%] { min-width: 0; flex: 1; gap: 5px; overflow-x: auto; }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SubjectsearchandcardsComponent, [{
        type: Component,
        args: [{ selector: 'app-subjectsearchandcards', imports: [CommonModule, FormsModule], template: "<main class=\"subjects-page directory-page\">\n  <header class=\"page-header\">\n    <span>Grade 12 resources</span>\n    <h1>Find your exam subject</h1>\n    <p>Search all official DBE subjects by name, learner terminology, subject area, language level or examination year.</p>\n  </header>\n\n  <section class=\"directory-tools directory-controls\" aria-label=\"Find and filter exam subjects\">\n    <div class=\"search-field\">\n      <label for=\"subject-search\">Search subjects</label>\n      <div class=\"input-wrap\">\n        <i class=\"fa-solid fa-magnifying-glass\" aria-hidden=\"true\"></i>\n        <input\n          id=\"subject-search\"\n          type=\"search\"\n          placeholder=\"Try maths, biology, CAT, EGD or English HL\"\n          [(ngModel)]=\"searchText\"\n          (ngModelChange)=\"onFiltersChanged()\"\n        >\n        <button *ngIf=\"searchText\" type=\"button\" aria-label=\"Clear subject search\" (click)=\"searchText = ''; onFiltersChanged()\">\n          <i class=\"fa-solid fa-xmark\" aria-hidden=\"true\"></i>\n        </button>\n      </div>\n      <small>Search understands common terms such as \u201Cmaths\u201D, \u201Cbiology\u201D, \u201CCAT\u201D and \u201Chome language\u201D.</small>\n    </div>\n\n    <div class=\"filter-grid directory-filter-grid\">\n      <label>\n        <span>Subject area</span>\n        <select [(ngModel)]=\"selectedCategory\" (ngModelChange)=\"onFiltersChanged()\">\n          <option *ngFor=\"let option of categoryOptions\" [ngValue]=\"option.value\">{{ option.label }}</option>\n        </select>\n      </label>\n\n      <label>\n        <span>Exam year</span>\n        <select [(ngModel)]=\"selectedYear\" (ngModelChange)=\"onFiltersChanged()\">\n          <option [ngValue]=\"'all'\">All available years</option>\n          <option *ngFor=\"let year of availableYears\" [ngValue]=\"year\">{{ year }}</option>\n        </select>\n      </label>\n\n      <label>\n        <span>Language level</span>\n        <select [(ngModel)]=\"selectedLanguageLevel\" (ngModelChange)=\"onFiltersChanged()\">\n          <option *ngFor=\"let option of languageLevelOptions\" [ngValue]=\"option.value\">{{ option.label }}</option>\n        </select>\n      </label>\n\n      <label>\n        <span>Sort subjects</span>\n        <select [(ngModel)]=\"sortBy\" (ngModelChange)=\"onFiltersChanged()\">\n          <option [ngValue]=\"'name'\">A\u2013Z</option>\n          <option [ngValue]=\"'documents'\">Most documents</option>\n          <option [ngValue]=\"'years'\">Most available years</option>\n        </select>\n      </label>\n    </div>\n  </section>\n\n  <section class=\"results-toolbar\" id=\"subject-results\" aria-live=\"polite\">\n    <div>\n      <strong *ngIf=\"filteredSubjects.length\">Showing {{ resultStart }}\u2013{{ resultEnd }} of {{ filteredSubjects.length }} subjects</strong>\n      <strong *ngIf=\"!filteredSubjects.length\">No matching subjects</strong>\n      <span *ngIf=\"hasActiveFilters\">Filtered from {{ subjects.length }} official subjects</span>\n      <span *ngIf=\"!hasActiveFilters\">All subjects from the prepared DBE directory</span>\n    </div>\n    <button *ngIf=\"hasActiveFilters\" type=\"button\" (click)=\"clearFilters()\">\n      <i class=\"fa-solid fa-rotate-left\" aria-hidden=\"true\"></i>\n      Reset filters\n    </button>\n  </section>\n\n  <section class=\"subject-grid\" *ngIf=\"paginatedSubjects.length\" aria-label=\"Available Grade 12 subjects\">\n    <button\n      class=\"subject-card\"\n      type=\"button\"\n      *ngFor=\"let subject of paginatedSubjects; trackBy: trackBySubjectSlug\"\n      (click)=\"openSubject(subject)\"\n      [attr.aria-label]=\"'Open ' + subject.name + ' examination resources'\"\n    >\n      <span class=\"card-topline\">\n        <span class=\"subject-icon\" [ngClass]=\"'category-' + getCategory(subject)\">\n          <i class=\"fa-solid\" [ngClass]=\"getCategoryIcon(subject)\" aria-hidden=\"true\"></i>\n        </span>\n        <span class=\"year-badge\">{{ subject.availableYears }} {{ subject.availableYears === 1 ? 'year' : 'years' }}</span>\n      </span>\n\n      <span class=\"subject-name\">{{ subject.name }}</span>\n      <span class=\"category-name\">{{ getCategoryLabel(subject) }}</span>\n\n      <span class=\"card-details\">\n        <span><strong>{{ subject.totalDocuments }}</strong> documents</span>\n        <span><strong>{{ getLatestYear(subject) }}</strong> latest year</span>\n      </span>\n\n      <span class=\"card-action\">\n        {{ selectedYear === 'all' ? 'Choose available year' : 'Open ' + selectedYear + ' papers' }}\n        <i class=\"fa-solid fa-arrow-right\" aria-hidden=\"true\"></i>\n      </span>\n    </button>\n  </section>\n\n  <nav class=\"pagination\" *ngIf=\"totalPages > 1\" aria-label=\"Subject pages\">\n    <button type=\"button\" class=\"page-step\" [disabled]=\"currentPage === 1\" (click)=\"goToPage(currentPage - 1)\">\n      <i class=\"fa-solid fa-chevron-left\" aria-hidden=\"true\"></i>\n      <span>Previous</span>\n    </button>\n    <div class=\"page-numbers\">\n      <button\n        type=\"button\"\n        *ngFor=\"let page of pageNumbers\"\n        [class.active]=\"page === currentPage\"\n        [attr.aria-current]=\"page === currentPage ? 'page' : null\"\n        [attr.aria-label]=\"'Go to subject page ' + page\"\n        (click)=\"goToPage(page)\"\n      >{{ page }}</button>\n    </div>\n    <button type=\"button\" class=\"page-step\" [disabled]=\"currentPage === totalPages\" (click)=\"goToPage(currentPage + 1)\">\n      <span>Next</span>\n      <i class=\"fa-solid fa-chevron-right\" aria-hidden=\"true\"></i>\n    </button>\n  </nav>\n\n  <section class=\"empty-state\" *ngIf=\"!paginatedSubjects.length\">\n    <i class=\"fa-solid fa-magnifying-glass\" aria-hidden=\"true\"></i>\n    <h2>No subjects match those filters</h2>\n    <p>Check the spelling, choose another year or remove one of the filters.</p>\n    <button type=\"button\" (click)=\"clearFilters()\">Show all subjects</button>\n  </section>\n</main>\n", styles: [".subject-grid,\n.pagination,\n.empty-state {\n  width: min(calc(100% - var(--layout-gutter)), var(--content-width));\n  margin-inline: auto;\n}\n\n.filter-grid {\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n}\n\n.subject-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 18px;\n}\n\n.subject-card {\n  min-height: 250px;\n  padding: 22px;\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-card);\n  color: inherit;\n  text-align: left;\n  background: #fff;\n  box-shadow: var(--shadow-card);\n  cursor: pointer;\n  transition: transform .2s ease, border-color .2s ease, box-shadow .2s ease;\n}\n\n.subject-card:hover {\n  transform: translateY(-4px);\n  border-color: #a8ccdf;\n  box-shadow: var(--shadow-card-hover);\n}\n\n.card-topline,\n.card-details,\n.card-action {\n  display: flex;\n  align-items: center;\n}\n\n.card-topline {\n  justify-content: space-between;\n  gap: 12px;\n}\n\n.subject-icon {\n  width: 44px;\n  height: 44px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 12px;\n  color: var(--color-primary);\n  background: var(--color-primary-soft);\n  font-size: 17px;\n}\n\n.category-commerce { color: #8d541d; background: #fff0df; }\n.category-humanities { color: #72508d; background: #f3eafa; }\n.category-technology { color: #176b64; background: #e3f5f2; }\n.category-languages { color: #9b3d5b; background: #fae8ee; }\n.category-creative-services { color: #a04e32; background: #fcebe4; }\n\n.year-badge {\n  padding: 6px 9px;\n  border-radius: 999px;\n  color: #526778;\n  background: #f1f5f8;\n  font-size: 9px;\n  font-weight: 800;\n}\n\n.subject-name {\n  margin-top: 19px;\n  display: block;\n  color: var(--color-navy);\n  font-size: 18px;\n  font-weight: 800;\n  line-height: 1.3;\n}\n\n.category-name {\n  margin-top: 5px;\n  display: block;\n  color: var(--color-muted);\n  font-size: 10px;\n}\n\n.card-details {\n  margin-top: 18px;\n  gap: 18px;\n  color: var(--color-muted);\n  font-size: 9px;\n}\n\n.card-details span {\n  display: grid;\n  gap: 2px;\n}\n\n.card-details strong {\n  color: var(--color-navy);\n  font-size: 12px;\n}\n\n.card-action {\n  margin-top: auto;\n  padding-top: 18px;\n  justify-content: space-between;\n  border-top: 1px solid var(--color-border);\n  color: var(--color-primary);\n  font-size: 11px;\n  font-weight: 800;\n}\n\n.pagination {\n  margin-top: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n}\n\n.pagination button {\n  min-width: 42px;\n  height: 42px;\n  padding: 0 12px;\n  border: 1px solid var(--color-border);\n  border-radius: 9px;\n  color: var(--color-navy);\n  background: #fff;\n  font-size: 11px;\n  font-weight: 800;\n  cursor: pointer;\n}\n\n.pagination button.active {\n  border-color: var(--color-primary);\n  color: #fff;\n  background: var(--color-primary);\n}\n\n.pagination button:disabled {\n  opacity: .45;\n  cursor: not-allowed;\n}\n\n.page-numbers {\n  display: flex;\n  gap: 7px;\n}\n\n.page-step {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n}\n\n.empty-state {\n  padding: 64px 20px;\n  text-align: center;\n  border: 1px dashed #bdc9d3;\n  border-radius: var(--radius-card);\n  background: #fff;\n}\n\n.empty-state > i { color: #9dabb7; font-size: 38px; }\n.empty-state h2 { margin: 14px 0 7px; color: var(--color-navy); }\n.empty-state p { margin: 0 0 18px; color: var(--color-muted); }\n.empty-state button {\n  min-height: var(--control-height);\n  padding: 10px 17px;\n  border: 0;\n  border-radius: 9px;\n  color: #fff;\n  background: var(--color-primary);\n  font-weight: 800;\n  cursor: pointer;\n}\n\n@media (max-width: 900px) {\n  .filter-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  .subject-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n}\n\n@media (max-width: 600px) {\n  .subject-grid,\n  .pagination,\n  .empty-state { width: min(calc(100% - var(--layout-gutter-mobile)), var(--content-width)); }\n  .filter-grid { grid-template-columns: 1fr; gap: 12px; }\n  .subject-grid { grid-template-columns: 1fr; gap: 13px; }\n  .subject-card { min-height: 226px; padding: 19px; }\n  .pagination { gap: 7px; }\n  .pagination button { min-width: 38px; height: 40px; padding: 0 9px; }\n  .page-step { flex: 0 0 40px; }\n  .page-step span { display: none; }\n  .page-numbers { min-width: 0; flex: 1; gap: 5px; overflow-x: auto; }\n}\n"] }]
    }], () => [{ type: i1.Router }, { type: Document, decorators: [{
                type: Inject,
                args: [DOCUMENT]
            }] }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SubjectsearchandcardsComponent, { className: "SubjectsearchandcardsComponent", filePath: "src/app/components/subjectsearchandcards/subjectsearchandcards.component.ts", lineNumber: 21 }); })();
