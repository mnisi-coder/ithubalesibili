import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PAST_PAPER_SUBJECTS } from '../../data/past-paper-catalog';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
import * as i2 from "@angular/common";
function SubjectyearssearchandcardsComponent_div_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 12);
    i0.ɵɵelement(1, "i", 13);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate3("Official data: ", ctx_r0.earliestYear, "\u2013", ctx_r0.latestYear, " \u00B7 ", ctx_r0.years.length, " available years");
} }
function SubjectyearssearchandcardsComponent_section_21_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 16);
    i0.ɵɵlistener("click", function SubjectyearssearchandcardsComponent_section_21_button_1_Template_button_click_0_listener() { const year_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.openYear(year_r3)); });
    i0.ɵɵelementStart(1, "span", 17);
    i0.ɵɵelement(2, "i", 18);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span", 19)(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "small");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "span", 20);
    i0.ɵɵtext(9, "View papers ");
    i0.ɵɵelement(10, "i", 21);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const year_r3 = ctx.$implicit;
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(year_r3.year);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", year_r3.documentCount, " ", year_r3.documentCount === 1 ? "document" : "documents", " available");
} }
function SubjectyearssearchandcardsComponent_section_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 14);
    i0.ɵɵtemplate(1, SubjectyearssearchandcardsComponent_section_21_button_1_Template, 11, 3, "button", 15);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.years);
} }
function SubjectyearssearchandcardsComponent_ng_template_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 22);
    i0.ɵɵelement(1, "i", 23);
    i0.ɵɵelementStart(2, "h2");
    i0.ɵɵtext(3, "No examination years found");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5, "There are currently no paper records for this subject.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "a", 5);
    i0.ɵɵtext(7, "Choose another subject");
    i0.ɵɵelementEnd()();
} }
export class SubjectyearssearchandcardsComponent {
    route;
    router;
    subjectName = '';
    years = [];
    constructor(route, router) {
        this.route = route;
        this.router = router;
    }
    ngOnInit() {
        this.subjectName =
            this.route.snapshot.paramMap.get('subjectName') || '';
        const subject = PAST_PAPER_SUBJECTS.find(item => item.name.toLowerCase() === this.subjectName.toLowerCase());
        if (subject) {
            this.subjectName = subject.name;
            this.years = subject.years;
        }
    }
    get earliestYear() {
        return this.years.length ? Math.min(...this.years.map(item => item.year)) : null;
    }
    get latestYear() {
        return this.years.length ? Math.max(...this.years.map(item => item.year)) : null;
    }
    openYear(year) {
        this.router.navigate([
            '/papers',
            this.subjectName,
            year.year
        ]);
    }
    static ɵfac = function SubjectyearssearchandcardsComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SubjectyearssearchandcardsComponent)(i0.ɵɵdirectiveInject(i1.ActivatedRoute), i0.ɵɵdirectiveInject(i1.Router)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SubjectyearssearchandcardsComponent, selectors: [["app-subjectyearssearchandcards"]], decls: 24, vars: 5, consts: [["noYears", ""], [1, "years-page", "detail-page"], ["aria-label", "Breadcrumb", 1, "breadcrumb"], ["routerLink", "/"], ["aria-hidden", "true", 1, "fa-solid", "fa-chevron-right"], ["routerLink", "/subjects"], ["aria-current", "page"], ["routerLink", "/subjects", 1, "back-link"], ["aria-hidden", "true", 1, "fa-solid", "fa-arrow-left"], [1, "page-header", "resource-page-header"], ["class", "year-range", 4, "ngIf"], ["class", "years-grid", "aria-label", "Available examination years", 4, "ngIf", "ngIfElse"], [1, "year-range"], ["aria-hidden", "true", 1, "fa-solid", "fa-database"], ["aria-label", "Available examination years", 1, "years-grid"], ["class", "year-card", "type", "button", 3, "click", 4, "ngFor", "ngForOf"], ["type", "button", 1, "year-card", 3, "click"], [1, "year-icon"], ["aria-hidden", "true", 1, "fa-solid", "fa-calendar-days"], [1, "year-copy"], [1, "view-link"], ["aria-hidden", "true", 1, "fa-solid", "fa-arrow-right"], [1, "empty-state"], ["aria-hidden", "true", 1, "fa-solid", "fa-folder-open"]], template: function SubjectyearssearchandcardsComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main", 1)(1, "nav", 2)(2, "a", 3);
            i0.ɵɵtext(3, "Home");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(4, "i", 4);
            i0.ɵɵelementStart(5, "a", 5);
            i0.ɵɵtext(6, "Exam Papers");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(7, "i", 4);
            i0.ɵɵelementStart(8, "span", 6);
            i0.ɵɵtext(9);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "a", 7);
            i0.ɵɵelement(11, "i", 8);
            i0.ɵɵtext(12, " Back to subjects ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "header", 9)(14, "span");
            i0.ɵɵtext(15, "Grade 12 resources");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "h1");
            i0.ɵɵtext(17);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(18, "p");
            i0.ɵɵtext(19, "Select a year to view the available NSC examination documents.");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(20, SubjectyearssearchandcardsComponent_div_20_Template, 4, 3, "div", 10);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(21, SubjectyearssearchandcardsComponent_section_21_Template, 2, 1, "section", 11)(22, SubjectyearssearchandcardsComponent_ng_template_22_Template, 8, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            const noYears_r4 = i0.ɵɵreference(23);
            i0.ɵɵadvance(9);
            i0.ɵɵtextInterpolate(ctx.subjectName);
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate(ctx.subjectName);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.years.length);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.years.length)("ngIfElse", noYears_r4);
        } }, dependencies: [CommonModule, i2.NgForOf, i2.NgIf, RouterLink], styles: [".year-range[_ngcontent-%COMP%] {\n  margin-top: 16px;\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  color: var(--color-primary);\n  font-size: 11px;\n  font-weight: 700;\n}\n\n.years-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 22px;\n}\n\n.year-card[_ngcontent-%COMP%] {\n  min-height: 235px;\n  padding: 25px;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-card);\n  color: inherit;\n  text-align: left;\n  background: #ffffff;\n  box-shadow: var(--shadow-card);\n  cursor: pointer;\n  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;\n}\n\n.year-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-5px);\n  border-color: #b6d5e8;\n  box-shadow: var(--shadow-card-hover);\n}\n\n.year-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 13px;\n  color: var(--color-primary);\n  background: var(--color-primary-soft);\n  font-size: 19px;\n}\n\n.year-copy[_ngcontent-%COMP%] {\n  margin-top: 22px;\n}\n\n.year-copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \n.year-copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n}\n\n.year-copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-navy);\n  font-size: 28px;\n}\n\n.year-copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  margin-top: 5px;\n  color: var(--color-muted);\n  font-size: 12px;\n}\n\n.view-link[_ngcontent-%COMP%] {\n  margin-top: auto;\n  padding-top: 20px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--color-primary);\n  font-size: 12px;\n  font-weight: 700;\n}\n\n.view-link[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  transition: transform 0.2s ease;\n}\n\n.year-card[_ngcontent-%COMP%]:hover   .view-link[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  transform: translateX(4px);\n}\n\n.empty-state[_ngcontent-%COMP%] {\n  padding: 70px 20px;\n  text-align: center;\n  border: 1px dashed #bdc9d3;\n  border-radius: var(--radius-card);\n  background: #ffffff;\n}\n\n.empty-state[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%] {\n  color: #9dabb7;\n  font-size: 40px;\n}\n\n.empty-state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 15px 0 7px;\n  color: var(--color-navy);\n}\n\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 20px;\n  color: var(--color-muted);\n}\n\n.empty-state[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  min-height: var(--control-height);\n  padding: 12px 18px;\n  display: inline-flex;\n  align-items: center;\n  border-radius: var(--radius-small);\n  color: #ffffff;\n  background: var(--color-primary);\n  font-size: 13px;\n  font-weight: 700;\n  text-decoration: none;\n}\n\n@media (max-width: 820px) {\n  .years-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n\n@media (max-width: 560px) {\n  .years-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 14px;\n  }\n\n  .year-card[_ngcontent-%COMP%] {\n    min-height: 0;\n    padding: 18px;\n    display: grid;\n    grid-template-columns: 44px minmax(0, 1fr) auto;\n    align-items: center;\n    gap: 14px;\n  }\n\n  .year-icon[_ngcontent-%COMP%] {\n    width: 44px;\n    height: 44px;\n  }\n\n  .year-copy[_ngcontent-%COMP%] {\n    min-width: 0;\n    margin-top: 0;\n  }\n\n  .year-copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n\n  .year-copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n    overflow-wrap: anywhere;\n  }\n\n  .view-link[_ngcontent-%COMP%] {\n    margin-top: 0;\n    padding-top: 0;\n    font-size: 0;\n  }\n\n  .view-link[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n    font-size: 12px;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SubjectyearssearchandcardsComponent, [{
        type: Component,
        args: [{ selector: 'app-subjectyearssearchandcards', imports: [CommonModule, RouterLink], template: "<main class=\"years-page detail-page\">\n  <nav class=\"breadcrumb\" aria-label=\"Breadcrumb\">\n    <a routerLink=\"/\">Home</a>\n    <i class=\"fa-solid fa-chevron-right\" aria-hidden=\"true\"></i>\n    <a routerLink=\"/subjects\">Exam Papers</a>\n    <i class=\"fa-solid fa-chevron-right\" aria-hidden=\"true\"></i>\n    <span aria-current=\"page\">{{ subjectName }}</span>\n  </nav>\n\n  <a class=\"back-link\" routerLink=\"/subjects\">\n    <i class=\"fa-solid fa-arrow-left\" aria-hidden=\"true\"></i>\n    Back to subjects\n  </a>\n\n  <header class=\"page-header resource-page-header\">\n    <span>Grade 12 resources</span>\n    <h1>{{ subjectName }}</h1>\n    <p>Select a year to view the available NSC examination documents.</p>\n    <div class=\"year-range\" *ngIf=\"years.length\">\n      <i class=\"fa-solid fa-database\" aria-hidden=\"true\"></i>\n      <span>Official data: {{ earliestYear }}\u2013{{ latestYear }} \u00B7 {{ years.length }} available years</span>\n    </div>\n  </header>\n\n  <section class=\"years-grid\" *ngIf=\"years.length; else noYears\" aria-label=\"Available examination years\">\n    <button class=\"year-card\" type=\"button\" *ngFor=\"let year of years\" (click)=\"openYear(year)\">\n      <span class=\"year-icon\"><i class=\"fa-solid fa-calendar-days\" aria-hidden=\"true\"></i></span>\n      <span class=\"year-copy\">\n        <strong>{{ year.year }}</strong>\n        <small>{{ year.documentCount }} {{ year.documentCount === 1 ? 'document' : 'documents' }} available</small>\n      </span>\n      <span class=\"view-link\">View papers <i class=\"fa-solid fa-arrow-right\" aria-hidden=\"true\"></i></span>\n    </button>\n  </section>\n\n  <ng-template #noYears>\n    <section class=\"empty-state\">\n      <i class=\"fa-solid fa-folder-open\" aria-hidden=\"true\"></i>\n      <h2>No examination years found</h2>\n      <p>There are currently no paper records for this subject.</p>\n      <a routerLink=\"/subjects\">Choose another subject</a>\n    </section>\n  </ng-template>\n</main>\n", styles: [".year-range {\n  margin-top: 16px;\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  color: var(--color-primary);\n  font-size: 11px;\n  font-weight: 700;\n}\n\n.years-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 22px;\n}\n\n.year-card {\n  min-height: 235px;\n  padding: 25px;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-card);\n  color: inherit;\n  text-align: left;\n  background: #ffffff;\n  box-shadow: var(--shadow-card);\n  cursor: pointer;\n  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;\n}\n\n.year-card:hover {\n  transform: translateY(-5px);\n  border-color: #b6d5e8;\n  box-shadow: var(--shadow-card-hover);\n}\n\n.year-icon {\n  width: 48px;\n  height: 48px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 13px;\n  color: var(--color-primary);\n  background: var(--color-primary-soft);\n  font-size: 19px;\n}\n\n.year-copy {\n  margin-top: 22px;\n}\n\n.year-copy strong,\n.year-copy small {\n  display: block;\n}\n\n.year-copy strong {\n  color: var(--color-navy);\n  font-size: 28px;\n}\n\n.year-copy small {\n  margin-top: 5px;\n  color: var(--color-muted);\n  font-size: 12px;\n}\n\n.view-link {\n  margin-top: auto;\n  padding-top: 20px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--color-primary);\n  font-size: 12px;\n  font-weight: 700;\n}\n\n.view-link i {\n  transition: transform 0.2s ease;\n}\n\n.year-card:hover .view-link i {\n  transform: translateX(4px);\n}\n\n.empty-state {\n  padding: 70px 20px;\n  text-align: center;\n  border: 1px dashed #bdc9d3;\n  border-radius: var(--radius-card);\n  background: #ffffff;\n}\n\n.empty-state > i {\n  color: #9dabb7;\n  font-size: 40px;\n}\n\n.empty-state h2 {\n  margin: 15px 0 7px;\n  color: var(--color-navy);\n}\n\n.empty-state p {\n  margin: 0 0 20px;\n  color: var(--color-muted);\n}\n\n.empty-state a {\n  min-height: var(--control-height);\n  padding: 12px 18px;\n  display: inline-flex;\n  align-items: center;\n  border-radius: var(--radius-small);\n  color: #ffffff;\n  background: var(--color-primary);\n  font-size: 13px;\n  font-weight: 700;\n  text-decoration: none;\n}\n\n@media (max-width: 820px) {\n  .years-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n\n@media (max-width: 560px) {\n  .years-grid {\n    grid-template-columns: 1fr;\n    gap: 14px;\n  }\n\n  .year-card {\n    min-height: 0;\n    padding: 18px;\n    display: grid;\n    grid-template-columns: 44px minmax(0, 1fr) auto;\n    align-items: center;\n    gap: 14px;\n  }\n\n  .year-icon {\n    width: 44px;\n    height: 44px;\n  }\n\n  .year-copy {\n    min-width: 0;\n    margin-top: 0;\n  }\n\n  .year-copy strong {\n    font-size: 24px;\n  }\n\n  .year-copy small {\n    overflow-wrap: anywhere;\n  }\n\n  .view-link {\n    margin-top: 0;\n    padding-top: 0;\n    font-size: 0;\n  }\n\n  .view-link i {\n    font-size: 12px;\n  }\n}\n"] }]
    }], () => [{ type: i1.ActivatedRoute }, { type: i1.Router }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SubjectyearssearchandcardsComponent, { className: "SubjectyearssearchandcardsComponent", filePath: "src/app/components/subjectyearssearchandcards/subjectyearssearchandcards.component.ts", lineNumber: 13 }); })();
