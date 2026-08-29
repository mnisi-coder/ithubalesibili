import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PAST_PAPER_SUBJECTS } from '../../data/past-paper-catalog';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
import * as i2 from "../../services/past-papers.service";
import * as i3 from "@angular/common";
const _c0 = a0 => ["/subject", a0];
function ForpapersandmemosComponent_div_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 16)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.papers.length);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.papers.length === 1 ? "unique document" : "unique documents");
} }
function ForpapersandmemosComponent_section_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 17);
    i0.ɵɵelement(1, "span", 18);
    i0.ɵɵelementStart(2, "h2");
    i0.ɵɵtext(3, "Loading examination documents");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5, "Retrieving the latest prepared DBE paper directory.");
    i0.ɵɵelementEnd()();
} }
function ForpapersandmemosComponent_section_25_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 19);
    i0.ɵɵelement(1, "i", 20);
    i0.ɵɵelementStart(2, "h2");
    i0.ɵɵtext(3, "We could not load these papers");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5, "Please try again. The official DBE links have not been changed.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 21);
    i0.ɵɵlistener("click", function ForpapersandmemosComponent_section_25_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.loadPapers()); });
    i0.ɵɵtext(7, "Try again");
    i0.ɵɵelementEnd()();
} }
function ForpapersandmemosComponent_section_26_section_1_a_10_span_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵelement(1, "i", 37);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const paper_r3 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(paper_r3.language);
} }
function ForpapersandmemosComponent_section_26_section_1_a_10_span_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵelement(1, "i", 38);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const paper_r3 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Paper ", paper_r3.paperNumber, "");
} }
function ForpapersandmemosComponent_section_26_section_1_a_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 28)(1, "span", 29);
    i0.ɵɵelement(2, "i", 30);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span", 31)(4, "span", 32);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "strong");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "span", 33);
    i0.ɵɵtemplate(9, ForpapersandmemosComponent_section_26_section_1_a_10_span_9_Template, 3, 1, "span", 34)(10, ForpapersandmemosComponent_section_26_section_1_a_10_span_10_Template, 3, 1, "span", 34);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "span", 35);
    i0.ɵɵtext(12, "Open on DBE ");
    i0.ɵɵelement(13, "i", 36);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const paper_r3 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("href", ctx_r0.documentUrl(paper_r3), i0.ɵɵsanitizeUrl)("ngClass", ctx_r0.documentClass(paper_r3.documentType));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngClass", ctx_r0.documentIcon(paper_r3.documentType));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(paper_r3.documentTypeLabel);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(paper_r3.title);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", paper_r3.language);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", paper_r3.paperNumber);
} }
function ForpapersandmemosComponent_section_26_section_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 24)(1, "header", 25)(2, "div")(3, "span");
    i0.ɵɵtext(4, "Examination session");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "strong");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "div", 26);
    i0.ɵɵtemplate(10, ForpapersandmemosComponent_section_26_section_1_a_10_Template, 14, 7, "a", 27);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const group_r4 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(group_r4.session);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", group_r4.papers.length, " ", group_r4.papers.length === 1 ? "document" : "documents", "");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", group_r4.papers)("ngForTrackBy", ctx_r0.trackByPaperId);
} }
function ForpapersandmemosComponent_section_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 22);
    i0.ɵɵtemplate(1, ForpapersandmemosComponent_section_26_section_1_Template, 11, 5, "section", 23);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.paperGroups);
} }
function ForpapersandmemosComponent_section_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 39);
    i0.ɵɵelement(1, "i", 40);
    i0.ɵɵelementStart(2, "h2");
    i0.ɵɵtext(3, "No papers available");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "a", 5);
    i0.ɵɵtext(7, "Choose another year");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate2("There are no prepared paper records for ", ctx_r0.subjectName, " in ", ctx_r0.year, ".");
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(3, _c0, ctx_r0.subjectName));
} }
function ForpapersandmemosComponent_aside_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "aside", 41);
    i0.ɵɵelement(1, "i", 42);
    i0.ɵɵelementStart(2, "div")(3, "strong");
    i0.ɵɵtext(4, "Official source");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6, "Every document opens directly on the South African Department of Basic Education website. Duplicate file links are shown only once.");
    i0.ɵɵelementEnd()()();
} }
export class ForpapersandmemosComponent {
    route;
    pastPapersService;
    subjectName = '';
    year = 0;
    papers = [];
    paperGroups = [];
    loading = true;
    loadError = false;
    constructor(route, pastPapersService) {
        this.route = route;
        this.pastPapersService = pastPapersService;
    }
    ngOnInit() {
        const routeSubject = this.route.snapshot.paramMap.get('subjectName') || '';
        const subject = PAST_PAPER_SUBJECTS.find(item => item.name.toLowerCase() === routeSubject.toLowerCase());
        this.subjectName = subject?.name || routeSubject;
        this.year = Number(this.route.snapshot.paramMap.get('year'));
        this.loadPapers(subject?.slug || this.slugify(routeSubject));
    }
    loadPapers(subjectSlug) {
        const slug = subjectSlug || this.slugify(this.subjectName);
        this.loading = true;
        this.loadError = false;
        this.pastPapersService.getPapers(slug, this.year).subscribe({
            next: response => {
                this.papers = response.data;
                this.paperGroups = this.groupBySession(response.data);
                this.loading = false;
            },
            error: () => {
                this.papers = [];
                this.paperGroups = [];
                this.loading = false;
                this.loadError = true;
            }
        });
    }
    documentUrl(paper) {
        return paper.resolvedPdfUrl || paper.downloadUrl;
    }
    documentIcon(type) {
        if (type === 'memorandum')
            return 'fa-circle-check';
        if (type === 'answer-book')
            return 'fa-book-open';
        if (type === 'exemplar')
            return 'fa-lightbulb';
        if (type === 'question-paper' || type === 'supplementary-paper')
            return 'fa-file-lines';
        return 'fa-paperclip';
    }
    documentClass(type) {
        if (type === 'memorandum')
            return 'memo';
        if (type === 'question-paper' || type === 'supplementary-paper')
            return 'question-paper';
        return 'supporting';
    }
    trackByPaperId(_, paper) {
        return paper.id;
    }
    groupBySession(papers) {
        const groups = new Map();
        for (const paper of papers) {
            const session = paper.session || 'Other resources';
            if (!groups.has(session))
                groups.set(session, []);
            groups.get(session)?.push(paper);
        }
        return [...groups.entries()].map(([session, groupedPapers]) => ({ session, papers: groupedPapers }));
    }
    slugify(value) {
        return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    }
    static ɵfac = function ForpapersandmemosComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ForpapersandmemosComponent)(i0.ɵɵdirectiveInject(i1.ActivatedRoute), i0.ɵɵdirectiveInject(i2.PastPapersService)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ForpapersandmemosComponent, selectors: [["app-forpapersandmemos"]], decls: 29, vars: 16, consts: [[1, "papers-page", "detail-page"], ["aria-label", "Breadcrumb", 1, "breadcrumb"], ["routerLink", "/"], ["aria-hidden", "true", 1, "fa-solid", "fa-chevron-right"], ["routerLink", "/subjects"], [3, "routerLink"], ["aria-current", "page"], [1, "back-link", 3, "routerLink"], ["aria-hidden", "true", 1, "fa-solid", "fa-arrow-left"], [1, "page-header", "resource-page-header"], ["class", "resource-summary", 4, "ngIf"], ["class", "status-state", "aria-live", "polite", 4, "ngIf"], ["class", "status-state error-state", "role", "alert", 4, "ngIf"], ["class", "paper-list", "aria-label", "Available examination resources", 4, "ngIf"], ["class", "status-state", 4, "ngIf"], ["class", "source-notice", 4, "ngIf"], [1, "resource-summary"], ["aria-live", "polite", 1, "status-state"], ["aria-hidden", "true", 1, "loading-spinner"], ["role", "alert", 1, "status-state", "error-state"], ["aria-hidden", "true", 1, "fa-solid", "fa-triangle-exclamation"], ["type", "button", 3, "click"], ["aria-label", "Available examination resources", 1, "paper-list"], ["class", "session-group", 4, "ngFor", "ngForOf"], [1, "session-group"], [1, "session-heading"], [1, "document-grid"], ["target", "_blank", "rel", "noopener noreferrer", "class", "document-card", 3, "href", "ngClass", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["target", "_blank", "rel", "noopener noreferrer", 1, "document-card", 3, "href", "ngClass"], [1, "file-icon"], ["aria-hidden", "true", 1, "fa-solid", 3, "ngClass"], [1, "document-copy"], [1, "document-type"], [1, "document-meta"], [4, "ngIf"], [1, "official-link"], ["aria-hidden", "true", 1, "fa-solid", "fa-arrow-up-right-from-square"], ["aria-hidden", "true", 1, "fa-solid", "fa-language"], ["aria-hidden", "true", 1, "fa-solid", "fa-file"], [1, "status-state"], ["aria-hidden", "true", 1, "fa-solid", "fa-folder-open"], [1, "source-notice"], ["aria-hidden", "true", 1, "fa-solid", "fa-shield-halved"]], template: function ForpapersandmemosComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main", 0)(1, "nav", 1)(2, "a", 2);
            i0.ɵɵtext(3, "Home");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(4, "i", 3);
            i0.ɵɵelementStart(5, "a", 4);
            i0.ɵɵtext(6, "Exam Papers");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(7, "i", 3);
            i0.ɵɵelementStart(8, "a", 5);
            i0.ɵɵtext(9);
            i0.ɵɵelementEnd();
            i0.ɵɵelement(10, "i", 3);
            i0.ɵɵelementStart(11, "span", 6);
            i0.ɵɵtext(12);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(13, "a", 7);
            i0.ɵɵelement(14, "i", 8);
            i0.ɵɵtext(15, " Back to available years ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "header", 9)(17, "span");
            i0.ɵɵtext(18, "Official DBE resources");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "h1");
            i0.ɵɵtext(20);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "p");
            i0.ɵɵtext(22);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(23, ForpapersandmemosComponent_div_23_Template, 5, 2, "div", 10);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(24, ForpapersandmemosComponent_section_24_Template, 6, 0, "section", 11)(25, ForpapersandmemosComponent_section_25_Template, 8, 0, "section", 12)(26, ForpapersandmemosComponent_section_26_Template, 2, 1, "section", 13)(27, ForpapersandmemosComponent_section_27_Template, 8, 5, "section", 14)(28, ForpapersandmemosComponent_aside_28_Template, 7, 0, "aside", 15);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(12, _c0, ctx.subjectName));
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.subjectName);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.year);
            i0.ɵɵadvance();
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(14, _c0, ctx.subjectName));
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate(ctx.subjectName);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1("", ctx.year, " examination papers, memoranda and supporting documents");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.loading && !ctx.loadError);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.loading);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.loading && ctx.loadError);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.loading && !ctx.loadError && ctx.paperGroups.length);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.loading && !ctx.loadError && !ctx.paperGroups.length);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.loading && !ctx.loadError && ctx.papers.length);
        } }, dependencies: [CommonModule, i3.NgClass, i3.NgForOf, i3.NgIf, RouterLink], styles: [".session-heading[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%], \n.document-type[_ngcontent-%COMP%] {\n  color: var(--color-accent-dark);\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 1px;\n  text-transform: uppercase;\n}\n\n.resource-summary[_ngcontent-%COMP%] {\n  margin-top: 18px;\n  display: inline-flex;\n  align-items: baseline;\n  gap: 6px;\n  color: var(--color-muted);\n  font-size: 12px;\n}\n\n.resource-summary[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n  font-size: 18px;\n}\n\n.paper-list[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 24px;\n}\n\n.session-group[_ngcontent-%COMP%] {\n  overflow: hidden;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-card);\n  background: #ffffff;\n  box-shadow: var(--shadow-card);\n}\n\n.session-heading[_ngcontent-%COMP%] {\n  padding: 22px 26px;\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 20px;\n  border-bottom: 1px solid var(--color-border);\n  background: #f8fbfd;\n}\n\n.session-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  color: var(--color-navy);\n  font-size: 22px;\n}\n\n.session-heading[_ngcontent-%COMP%]    > strong[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  font-size: 11px;\n  font-weight: 700;\n}\n\n.document-grid[_ngcontent-%COMP%] {\n  padding: 18px;\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n}\n\n.document-card[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: 122px;\n  padding: 18px;\n  display: grid;\n  grid-template-columns: 46px minmax(0, 1fr);\n  gap: 14px;\n  border: 1px solid var(--color-border);\n  border-radius: 13px;\n  color: inherit;\n  text-decoration: none;\n  background: #fbfdff;\n  transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;\n}\n\n.document-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n}\n\n.file-icon[_ngcontent-%COMP%] {\n  width: 46px;\n  height: 46px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 12px;\n  font-size: 17px;\n}\n\n.document-copy[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n\n.document-copy[_ngcontent-%COMP%]    > strong[_ngcontent-%COMP%] {\n  margin-top: 4px;\n  display: block;\n  color: var(--color-navy);\n  font-size: 13px;\n  line-height: 1.45;\n  overflow-wrap: anywhere;\n}\n\n.document-meta[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px 12px;\n  color: var(--color-muted);\n  font-size: 10px;\n}\n\n.document-meta[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n}\n\n.official-link[_ngcontent-%COMP%] {\n  grid-column: 2;\n  align-self: end;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--color-primary);\n  font-size: 10px;\n  font-weight: 800;\n}\n\n.question-paper[_ngcontent-%COMP%]:hover {\n  border-color: #b5d4e7;\n  background: #f3faff;\n}\n\n.question-paper[_ngcontent-%COMP%]   .file-icon[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n  background: var(--color-primary-soft);\n}\n\n.memo[_ngcontent-%COMP%]:hover {\n  border-color: #b9dfca;\n  background: #f3fbf6;\n}\n\n.memo[_ngcontent-%COMP%]   .file-icon[_ngcontent-%COMP%] {\n  color: #17663a;\n  background: #e4f6ec;\n}\n\n.supporting[_ngcontent-%COMP%]:hover {\n  border-color: #f0c9a7;\n  background: #fff8f1;\n}\n\n.supporting[_ngcontent-%COMP%]   .file-icon[_ngcontent-%COMP%] {\n  color: #a95116;\n  background: #fff0e3;\n}\n\n.source-notice[_ngcontent-%COMP%] {\n  margin-top: 22px;\n  padding: 17px 19px;\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  border: 1px solid #cfe3ef;\n  border-radius: 12px;\n  color: #335d75;\n  background: #f1f9fd;\n}\n\n.source-notice[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%] {\n  margin-top: 2px;\n  color: var(--color-primary);\n}\n\n.source-notice[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: var(--color-navy);\n  font-size: 12px;\n}\n\n.source-notice[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 3px 0 0;\n  font-size: 11px;\n  line-height: 1.65;\n}\n\n.status-state[_ngcontent-%COMP%] {\n  padding: 70px 20px;\n  text-align: center;\n  border: 1px dashed #bdc9d3;\n  border-radius: var(--radius-card);\n  background: #ffffff;\n}\n\n.status-state[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%] {\n  color: #9dabb7;\n  font-size: 38px;\n}\n\n.status-state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 15px 0 7px;\n  color: var(--color-navy);\n}\n\n.status-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 auto 20px;\n  color: var(--color-muted);\n}\n\n.status-state[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], \n.status-state[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  min-height: var(--control-height);\n  padding: 12px 18px;\n  display: inline-flex;\n  align-items: center;\n  border: 0;\n  border-radius: var(--radius-small);\n  color: #ffffff;\n  background: var(--color-primary);\n  font: inherit;\n  font-size: 13px;\n  font-weight: 700;\n  text-decoration: none;\n  cursor: pointer;\n}\n\n.error-state[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%] {\n  color: #b45425;\n}\n\n.loading-spinner[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  display: inline-block;\n  border: 3px solid #d6e6ef;\n  border-top-color: var(--color-primary);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n\n@keyframes _ngcontent-%COMP%_spin {\n  to { transform: rotate(360deg); }\n}\n\n@media (max-width: 720px) {\n  .paper-list[_ngcontent-%COMP%] {\n    gap: 16px;\n  }\n\n  .session-heading[_ngcontent-%COMP%] {\n    padding: 18px;\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 8px;\n  }\n\n  .document-grid[_ngcontent-%COMP%] {\n    padding: 12px;\n    grid-template-columns: 1fr;\n    gap: 10px;\n  }\n\n  .document-card[_ngcontent-%COMP%] {\n    min-height: 116px;\n    padding: 14px;\n    grid-template-columns: 42px minmax(0, 1fr);\n    gap: 12px;\n  }\n\n  .file-icon[_ngcontent-%COMP%] {\n    width: 42px;\n    height: 42px;\n  }\n\n  .source-notice[_ngcontent-%COMP%] {\n    margin-top: 16px;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .loading-spinner[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ForpapersandmemosComponent, [{
        type: Component,
        args: [{ selector: 'app-forpapersandmemos', imports: [CommonModule, RouterLink], template: "<main class=\"papers-page detail-page\">\n  <nav class=\"breadcrumb\" aria-label=\"Breadcrumb\">\n    <a routerLink=\"/\">Home</a>\n    <i class=\"fa-solid fa-chevron-right\" aria-hidden=\"true\"></i>\n    <a routerLink=\"/subjects\">Exam Papers</a>\n    <i class=\"fa-solid fa-chevron-right\" aria-hidden=\"true\"></i>\n    <a [routerLink]=\"['/subject', subjectName]\">{{ subjectName }}</a>\n    <i class=\"fa-solid fa-chevron-right\" aria-hidden=\"true\"></i>\n    <span aria-current=\"page\">{{ year }}</span>\n  </nav>\n\n  <a class=\"back-link\" [routerLink]=\"['/subject', subjectName]\">\n    <i class=\"fa-solid fa-arrow-left\" aria-hidden=\"true\"></i>\n    Back to available years\n  </a>\n\n  <header class=\"page-header resource-page-header\">\n    <span>Official DBE resources</span>\n    <h1>{{ subjectName }}</h1>\n    <p>{{ year }} examination papers, memoranda and supporting documents</p>\n    <div class=\"resource-summary\" *ngIf=\"!loading && !loadError\">\n      <strong>{{ papers.length }}</strong>\n      <span>{{ papers.length === 1 ? 'unique document' : 'unique documents' }}</span>\n    </div>\n  </header>\n\n  <section class=\"status-state\" *ngIf=\"loading\" aria-live=\"polite\">\n    <span class=\"loading-spinner\" aria-hidden=\"true\"></span>\n    <h2>Loading examination documents</h2>\n    <p>Retrieving the latest prepared DBE paper directory.</p>\n  </section>\n\n  <section class=\"status-state error-state\" *ngIf=\"!loading && loadError\" role=\"alert\">\n    <i class=\"fa-solid fa-triangle-exclamation\" aria-hidden=\"true\"></i>\n    <h2>We could not load these papers</h2>\n    <p>Please try again. The official DBE links have not been changed.</p>\n    <button type=\"button\" (click)=\"loadPapers()\">Try again</button>\n  </section>\n\n  <section\n    class=\"paper-list\"\n    *ngIf=\"!loading && !loadError && paperGroups.length\"\n    aria-label=\"Available examination resources\"\n  >\n    <section class=\"session-group\" *ngFor=\"let group of paperGroups\">\n      <header class=\"session-heading\">\n        <div>\n          <span>Examination session</span>\n          <h2>{{ group.session }}</h2>\n        </div>\n        <strong>{{ group.papers.length }} {{ group.papers.length === 1 ? 'document' : 'documents' }}</strong>\n      </header>\n\n      <div class=\"document-grid\">\n        <a\n          *ngFor=\"let paper of group.papers; trackBy: trackByPaperId\"\n          [href]=\"documentUrl(paper)\"\n          target=\"_blank\"\n          rel=\"noopener noreferrer\"\n          class=\"document-card\"\n          [ngClass]=\"documentClass(paper.documentType)\"\n        >\n          <span class=\"file-icon\"><i class=\"fa-solid\" [ngClass]=\"documentIcon(paper.documentType)\" aria-hidden=\"true\"></i></span>\n          <span class=\"document-copy\">\n            <span class=\"document-type\">{{ paper.documentTypeLabel }}</span>\n            <strong>{{ paper.title }}</strong>\n            <span class=\"document-meta\">\n              <span *ngIf=\"paper.language\"><i class=\"fa-solid fa-language\" aria-hidden=\"true\"></i>{{ paper.language }}</span>\n              <span *ngIf=\"paper.paperNumber\"><i class=\"fa-solid fa-file\" aria-hidden=\"true\"></i>Paper {{ paper.paperNumber }}</span>\n            </span>\n          </span>\n          <span class=\"official-link\">Open on DBE <i class=\"fa-solid fa-arrow-up-right-from-square\" aria-hidden=\"true\"></i></span>\n        </a>\n      </div>\n    </section>\n  </section>\n\n  <section class=\"status-state\" *ngIf=\"!loading && !loadError && !paperGroups.length\">\n    <i class=\"fa-solid fa-folder-open\" aria-hidden=\"true\"></i>\n    <h2>No papers available</h2>\n    <p>There are no prepared paper records for {{ subjectName }} in {{ year }}.</p>\n    <a [routerLink]=\"['/subject', subjectName]\">Choose another year</a>\n  </section>\n\n  <aside class=\"source-notice\" *ngIf=\"!loading && !loadError && papers.length\">\n    <i class=\"fa-solid fa-shield-halved\" aria-hidden=\"true\"></i>\n    <div>\n      <strong>Official source</strong>\n      <p>Every document opens directly on the South African Department of Basic Education website. Duplicate file links are shown only once.</p>\n    </div>\n  </aside>\n</main>\n", styles: [".session-heading > div > span,\n.document-type {\n  color: var(--color-accent-dark);\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 1px;\n  text-transform: uppercase;\n}\n\n.resource-summary {\n  margin-top: 18px;\n  display: inline-flex;\n  align-items: baseline;\n  gap: 6px;\n  color: var(--color-muted);\n  font-size: 12px;\n}\n\n.resource-summary strong {\n  color: var(--color-primary);\n  font-size: 18px;\n}\n\n.paper-list {\n  display: grid;\n  gap: 24px;\n}\n\n.session-group {\n  overflow: hidden;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-card);\n  background: #ffffff;\n  box-shadow: var(--shadow-card);\n}\n\n.session-heading {\n  padding: 22px 26px;\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 20px;\n  border-bottom: 1px solid var(--color-border);\n  background: #f8fbfd;\n}\n\n.session-heading h2 {\n  margin: 4px 0 0;\n  color: var(--color-navy);\n  font-size: 22px;\n}\n\n.session-heading > strong {\n  color: var(--color-muted);\n  font-size: 11px;\n  font-weight: 700;\n}\n\n.document-grid {\n  padding: 18px;\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n}\n\n.document-card {\n  position: relative;\n  min-height: 122px;\n  padding: 18px;\n  display: grid;\n  grid-template-columns: 46px minmax(0, 1fr);\n  gap: 14px;\n  border: 1px solid var(--color-border);\n  border-radius: 13px;\n  color: inherit;\n  text-decoration: none;\n  background: #fbfdff;\n  transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;\n}\n\n.document-card:hover {\n  transform: translateY(-2px);\n}\n\n.file-icon {\n  width: 46px;\n  height: 46px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 12px;\n  font-size: 17px;\n}\n\n.document-copy {\n  min-width: 0;\n}\n\n.document-copy > strong {\n  margin-top: 4px;\n  display: block;\n  color: var(--color-navy);\n  font-size: 13px;\n  line-height: 1.45;\n  overflow-wrap: anywhere;\n}\n\n.document-meta {\n  margin-top: 8px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px 12px;\n  color: var(--color-muted);\n  font-size: 10px;\n}\n\n.document-meta > span {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n}\n\n.official-link {\n  grid-column: 2;\n  align-self: end;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--color-primary);\n  font-size: 10px;\n  font-weight: 800;\n}\n\n.question-paper:hover {\n  border-color: #b5d4e7;\n  background: #f3faff;\n}\n\n.question-paper .file-icon {\n  color: var(--color-primary);\n  background: var(--color-primary-soft);\n}\n\n.memo:hover {\n  border-color: #b9dfca;\n  background: #f3fbf6;\n}\n\n.memo .file-icon {\n  color: #17663a;\n  background: #e4f6ec;\n}\n\n.supporting:hover {\n  border-color: #f0c9a7;\n  background: #fff8f1;\n}\n\n.supporting .file-icon {\n  color: #a95116;\n  background: #fff0e3;\n}\n\n.source-notice {\n  margin-top: 22px;\n  padding: 17px 19px;\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  border: 1px solid #cfe3ef;\n  border-radius: 12px;\n  color: #335d75;\n  background: #f1f9fd;\n}\n\n.source-notice > i {\n  margin-top: 2px;\n  color: var(--color-primary);\n}\n\n.source-notice strong {\n  display: block;\n  color: var(--color-navy);\n  font-size: 12px;\n}\n\n.source-notice p {\n  margin: 3px 0 0;\n  font-size: 11px;\n  line-height: 1.65;\n}\n\n.status-state {\n  padding: 70px 20px;\n  text-align: center;\n  border: 1px dashed #bdc9d3;\n  border-radius: var(--radius-card);\n  background: #ffffff;\n}\n\n.status-state > i {\n  color: #9dabb7;\n  font-size: 38px;\n}\n\n.status-state h2 {\n  margin: 15px 0 7px;\n  color: var(--color-navy);\n}\n\n.status-state p {\n  margin: 0 auto 20px;\n  color: var(--color-muted);\n}\n\n.status-state a,\n.status-state button {\n  min-height: var(--control-height);\n  padding: 12px 18px;\n  display: inline-flex;\n  align-items: center;\n  border: 0;\n  border-radius: var(--radius-small);\n  color: #ffffff;\n  background: var(--color-primary);\n  font: inherit;\n  font-size: 13px;\n  font-weight: 700;\n  text-decoration: none;\n  cursor: pointer;\n}\n\n.error-state > i {\n  color: #b45425;\n}\n\n.loading-spinner {\n  width: 36px;\n  height: 36px;\n  display: inline-block;\n  border: 3px solid #d6e6ef;\n  border-top-color: var(--color-primary);\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n\n@keyframes spin {\n  to { transform: rotate(360deg); }\n}\n\n@media (max-width: 720px) {\n  .paper-list {\n    gap: 16px;\n  }\n\n  .session-heading {\n    padding: 18px;\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 8px;\n  }\n\n  .document-grid {\n    padding: 12px;\n    grid-template-columns: 1fr;\n    gap: 10px;\n  }\n\n  .document-card {\n    min-height: 116px;\n    padding: 14px;\n    grid-template-columns: 42px minmax(0, 1fr);\n    gap: 12px;\n  }\n\n  .file-icon {\n    width: 42px;\n    height: 42px;\n  }\n\n  .source-notice {\n    margin-top: 16px;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .loading-spinner {\n    animation: none;\n  }\n}\n"] }]
    }], () => [{ type: i1.ActivatedRoute }, { type: i2.PastPapersService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ForpapersandmemosComponent, { className: "ForpapersandmemosComponent", filePath: "src/app/components/forpapersandmemos/forpapersandmemos.component.ts", lineNumber: 19 }); })();
