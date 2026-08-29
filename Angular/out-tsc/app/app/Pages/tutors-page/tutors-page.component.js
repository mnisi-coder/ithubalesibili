import { DOCUMENT } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { finalize } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TutorCardComponent } from '../../Components/tutor-card/tutor-card.component';
import { TutorFiltersComponent } from '../../Components/tutor-filters/tutor-filters.component';
import { environment } from '../../../environments/environment';
import * as i0 from "@angular/core";
import * as i1 from "../../Services/tutor.service";
import * as i2 from "@angular/router";
import * as i3 from "@angular/platform-browser";
const _forTrack0 = ($index, $item) => $item.id;
function TutorsPageComponent_Conditional_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 6);
    i0.ɵɵelement(1, "span", 8);
    i0.ɵɵelementStart(2, "h2");
    i0.ɵɵtext(3, "Finding tutors\u2026");
    i0.ɵɵelementEnd()();
} }
function TutorsPageComponent_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 7)(1, "h2");
    i0.ɵɵtext(2, "We could not load tutors");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 9);
    i0.ɵɵlistener("click", function TutorsPageComponent_Conditional_18_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.updateFilters(ctx_r1.filters)); });
    i0.ɵɵtext(6, "Try again");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.errorMessage);
} }
function TutorsPageComponent_Conditional_19_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 6)(1, "h2");
    i0.ɵɵtext(2, "No approved tutors match these filters yet.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4, "Try widening the location, subject or lesson type.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 9);
    i0.ɵɵlistener("click", function TutorsPageComponent_Conditional_19_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.updateFilters({})); });
    i0.ɵɵtext(6, "Clear filters");
    i0.ɵɵelementEnd()();
} }
function TutorsPageComponent_Conditional_20_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-tutor-card", 11);
} if (rf & 2) {
    const tutor_r4 = ctx.$implicit;
    i0.ɵɵproperty("tutor", tutor_r4);
} }
function TutorsPageComponent_Conditional_20_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "nav", 12)(1, "button", 13);
    i0.ɵɵlistener("click", function TutorsPageComponent_Conditional_20_Conditional_3_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.goToPage(ctx_r1.result.page - 1)); });
    i0.ɵɵtext(2, "Previous");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 13);
    i0.ɵɵlistener("click", function TutorsPageComponent_Conditional_20_Conditional_3_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.goToPage(ctx_r1.result.page + 1)); });
    i0.ɵɵtext(6, "Next");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.result.page <= 1);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("Page ", ctx_r1.result.page, " of ", ctx_r1.result.totalPages, "");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.result.page >= ctx_r1.result.totalPages);
} }
function TutorsPageComponent_Conditional_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 10);
    i0.ɵɵrepeaterCreate(1, TutorsPageComponent_Conditional_20_For_2_Template, 1, 1, "app-tutor-card", 11, _forTrack0);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, TutorsPageComponent_Conditional_20_Conditional_3_Template, 7, 4, "nav", 12);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.result.items);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.result.totalPages > 1 ? 3 : -1);
} }
export class TutorsPageComponent {
    tutorService;
    route;
    router;
    destroyRef;
    title;
    meta;
    document;
    filters = { page: 1, pageSize: 12, sort: 'newest' };
    subjects = [];
    result = { items: [], total: 0, page: 1, pageSize: 12, totalPages: 0 };
    loading = true;
    errorMessage = '';
    constructor(tutorService, route, router, destroyRef, title, meta, document) {
        this.tutorService = tutorService;
        this.route = route;
        this.router = router;
        this.destroyRef = destroyRef;
        this.title = title;
        this.meta = meta;
        this.document = document;
    }
    ngOnInit() {
        this.setMetadata();
        this.tutorService.subjects().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: subjects => this.subjects = subjects,
            error: () => this.subjects = []
        });
        this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
            this.filters = this.fromParams(params);
            this.load();
        });
    }
    updateFilters(filters) {
        this.router.navigate([], { relativeTo: this.route, queryParams: this.clean({ ...filters, page: 1, pageSize: 12 }) });
    }
    goToPage(page) {
        if (page < 1 || page > this.result.totalPages || page === this.result.page)
            return;
        this.router.navigate([], { relativeTo: this.route, queryParams: this.clean({ ...this.filters, page }) });
    }
    load() {
        this.loading = true;
        this.errorMessage = '';
        this.tutorService.list(this.filters).pipe(finalize(() => this.loading = false), takeUntilDestroyed(this.destroyRef)).subscribe({
            next: result => this.result = result,
            error: () => {
                this.result = { items: [], total: 0, page: 1, pageSize: 12, totalPages: 0 };
                this.errorMessage = 'Tutor results could not be loaded. Please try again shortly.';
            }
        });
    }
    fromParams(params) {
        const numberValue = (name) => {
            const value = params.get(name);
            return value !== null && value !== '' && Number.isFinite(Number(value)) ? Number(value) : null;
        };
        return this.clean({
            q: params.get('q') ?? '', subject: params.get('subject') ?? '', province: params.get('province') ?? '',
            city: params.get('city') ?? '', area: params.get('area') ?? '', mode: params.get('mode') ?? '',
            level: params.get('level') ?? '', minRate: numberValue('minRate'), maxRate: numberValue('maxRate'),
            sort: params.get('sort') ?? 'newest', page: Math.max(1, numberValue('page') ?? 1), pageSize: 12
        });
    }
    clean(filters) {
        return Object.fromEntries(Object.entries(filters).filter(([, value]) => value !== '' && value !== null && value !== undefined));
    }
    setMetadata() {
        const pageTitle = 'Find Tutors in South Africa | Second Chance South Africa';
        const description = 'Search reviewed tutor profiles by subject, province, city, learner level and online or in-person lesson options.';
        this.title.setTitle(pageTitle);
        this.meta.updateTag({ name: 'description', content: description });
        this.meta.updateTag({ property: 'og:title', content: pageTitle });
        this.meta.updateTag({ property: 'og:description', content: description });
        this.meta.updateTag({ property: 'og:type', content: 'website' });
        this.setCanonical(`${environment.publicSiteUrl}/tutors`);
    }
    setCanonical(url) {
        let link = this.document.head.querySelector('link[rel="canonical"]');
        if (!link) {
            link = this.document.createElement('link');
            link.rel = 'canonical';
            this.document.head.appendChild(link);
        }
        link.href = url;
    }
    static ɵfac = function TutorsPageComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || TutorsPageComponent)(i0.ɵɵdirectiveInject(i1.TutorService), i0.ɵɵdirectiveInject(i2.ActivatedRoute), i0.ɵɵdirectiveInject(i2.Router), i0.ɵɵdirectiveInject(i0.DestroyRef), i0.ɵɵdirectiveInject(i3.Title), i0.ɵɵdirectiveInject(i3.Meta), i0.ɵɵdirectiveInject(DOCUMENT)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: TutorsPageComponent, selectors: [["app-tutors-page"]], decls: 21, vars: 5, consts: [[1, "tutors-page"], [1, "tutor-intro"], [1, "directory-layout"], [3, "filtersChange", "subjects", "filters"], ["aria-live", "polite", "aria-busy", "loading", 1, "results"], [1, "results-header"], [1, "state"], [1, "state", "error"], ["aria-hidden", "true", 1, "loader"], ["type", "button", 3, "click"], [1, "tutor-list"], [3, "tutor"], ["aria-label", "Tutor results pages", 1, "pagination"], ["type", "button", 3, "click", "disabled"]], template: function TutorsPageComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main", 0)(1, "section", 1)(2, "span");
            i0.ɵɵtext(3, "Tutor directory");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "h1");
            i0.ɵɵtext(5, "Find a tutor who can help you move forward.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "p");
            i0.ɵɵtext(7, "Search by subject, location and lesson type to find tutors who match what you need.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(8, "div", 2)(9, "app-tutor-filters", 3);
            i0.ɵɵlistener("filtersChange", function TutorsPageComponent_Template_app_tutor_filters_filtersChange_9_listener($event) { return ctx.updateFilters($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "section", 4)(11, "div", 5)(12, "div")(13, "strong");
            i0.ɵɵtext(14);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "span");
            i0.ɵɵtext(16, "Only approved and published profiles are shown.");
            i0.ɵɵelementEnd()()();
            i0.ɵɵtemplate(17, TutorsPageComponent_Conditional_17_Template, 4, 0, "div", 6)(18, TutorsPageComponent_Conditional_18_Template, 7, 1, "div", 7)(19, TutorsPageComponent_Conditional_19_Template, 7, 0, "div", 6)(20, TutorsPageComponent_Conditional_20_Template, 4, 1);
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(9);
            i0.ɵɵproperty("subjects", ctx.subjects)("filters", ctx.filters);
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate2("", ctx.result.total, " ", ctx.result.total === 1 ? "tutor" : "tutors", "");
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.loading ? 17 : ctx.errorMessage ? 18 : !ctx.result.items.length ? 19 : 20);
        } }, dependencies: [TutorCardComponent, TutorFiltersComponent], styles: [".tutors-page[_ngcontent-%COMP%] { min-height: 100vh; padding: 58px 0 82px; }\n.tutor-intro[_ngcontent-%COMP%], .directory-layout[_ngcontent-%COMP%] { width: min(calc(100% - var(--layout-gutter)), 1220px); margin-inline: auto; }\n.tutor-intro[_ngcontent-%COMP%] { max-width: 820px; text-align: center; }\n.tutor-intro[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { color: var(--color-accent-dark); font-size: 12px; font-weight: 800; letter-spacing: 1.6px; text-transform: uppercase; }\n.tutor-intro[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { margin: 9px 0 13px; color: var(--color-navy); font-size: clamp(34px, 5vw, 53px); line-height: 1.12; }\n.tutor-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 0; color: var(--color-muted); line-height: 1.7; }\n.directory-layout[_ngcontent-%COMP%] { margin-top: 38px; display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 25px; align-items: start; }\napp-tutor-filters[_ngcontent-%COMP%] { position: sticky; top: 98px; }\n.results-header[_ngcontent-%COMP%] { min-height: 62px; display: flex; align-items: start; justify-content: space-between; }\n.results-header[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .results-header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { display: block; }\n.results-header[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { color: var(--color-navy); font-size: 18px; }\n.results-header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { margin-top: 3px; color: var(--color-muted); font-size: 12px; }\n.tutor-list[_ngcontent-%COMP%] { display: grid; gap: 18px; }\n.state[_ngcontent-%COMP%] { min-height: 350px; padding: 40px; display: grid; place-items: center; align-content: center; text-align: center; border: 1px dashed #b8c9d6; border-radius: var(--radius-card); background: #fff; }\n.state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin: 12px 0 6px; color: var(--color-navy); font-size: 22px; }\n.state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 0 0 18px; color: var(--color-muted); }\n.state[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-height: 44px; padding: 10px 17px; border: 0; border-radius: 9px; color: #fff; background: var(--color-primary); font-weight: 800; }\n.loader[_ngcontent-%COMP%] { width: 34px; height: 34px; border: 4px solid #d9e8f1; border-top-color: var(--color-primary); border-radius: 50%; animation: _ngcontent-%COMP%_spin .75s linear infinite; }\n.pagination[_ngcontent-%COMP%] { margin-top: 24px; display: flex; align-items: center; justify-content: center; gap: 16px; }\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-height: 42px; padding: 9px 14px; border: 1px solid var(--color-primary); border-radius: 8px; color: var(--color-primary); background: #fff; font-weight: 700; }\n.pagination[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled { opacity: .45; }\n.pagination[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { color: var(--color-muted); font-size: 12px; }\n@keyframes _ngcontent-%COMP%_spin { to { transform: rotate(360deg); } }\n\n@media (max-width: 820px) {\n  .tutors-page[_ngcontent-%COMP%] { padding-top: 42px; }\n  .tutor-intro[_ngcontent-%COMP%], .directory-layout[_ngcontent-%COMP%] { width: min(calc(100% - var(--layout-gutter-mobile)), 1220px); }\n  .directory-layout[_ngcontent-%COMP%] { grid-template-columns: 1fr; gap: 16px; }\n  app-tutor-filters[_ngcontent-%COMP%] { position: static; }\n  .results-header[_ngcontent-%COMP%] { min-height: 55px; }\n}\n\n@media (max-width: 430px) { .state[_ngcontent-%COMP%] { min-height: 290px; padding: 24px 18px; } }"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(TutorsPageComponent, [{
        type: Component,
        args: [{ selector: 'app-tutors-page', standalone: true, imports: [TutorCardComponent, TutorFiltersComponent], template: "<main class=\"tutors-page\">\n  <section class=\"tutor-intro\">\n    <span>Tutor directory</span>\n    <h1>Find a tutor who can help you move forward.</h1>\n    <p>Search by subject, location and lesson type to find tutors who match what you need.</p>\n  </section>\n\n  <div class=\"directory-layout\">\n    <app-tutor-filters [subjects]=\"subjects\" [filters]=\"filters\" (filtersChange)=\"updateFilters($event)\" />\n\n    <section class=\"results\" aria-live=\"polite\" aria-busy=\"loading\">\n      <div class=\"results-header\">\n        <div>\n          <strong>{{ result.total }} {{ result.total === 1 ? 'tutor' : 'tutors' }}</strong>\n          <span>Only approved and published profiles are shown.</span>\n        </div>\n      </div>\n\n      @if (loading) {\n        <div class=\"state\"><span class=\"loader\" aria-hidden=\"true\"></span><h2>Finding tutors\u2026</h2></div>\n      } @else if (errorMessage) {\n        <div class=\"state error\"><h2>We could not load tutors</h2><p>{{ errorMessage }}</p><button type=\"button\" (click)=\"updateFilters(filters)\">Try again</button></div>\n      } @else if (!result.items.length) {\n        <div class=\"state\"><h2>No approved tutors match these filters yet.</h2><p>Try widening the location, subject or lesson type.</p><button type=\"button\" (click)=\"updateFilters({})\">Clear filters</button></div>\n      } @else {\n        <div class=\"tutor-list\">\n          @for (tutor of result.items; track tutor.id) { <app-tutor-card [tutor]=\"tutor\" /> }\n        </div>\n        @if (result.totalPages > 1) {\n          <nav class=\"pagination\" aria-label=\"Tutor results pages\">\n            <button type=\"button\" [disabled]=\"result.page <= 1\" (click)=\"goToPage(result.page - 1)\">Previous</button>\n            <span>Page {{ result.page }} of {{ result.totalPages }}</span>\n            <button type=\"button\" [disabled]=\"result.page >= result.totalPages\" (click)=\"goToPage(result.page + 1)\">Next</button>\n          </nav>\n        }\n      }\n    </section>\n  </div>\n</main>\n", styles: [".tutors-page { min-height: 100vh; padding: 58px 0 82px; }\n.tutor-intro, .directory-layout { width: min(calc(100% - var(--layout-gutter)), 1220px); margin-inline: auto; }\n.tutor-intro { max-width: 820px; text-align: center; }\n.tutor-intro > span { color: var(--color-accent-dark); font-size: 12px; font-weight: 800; letter-spacing: 1.6px; text-transform: uppercase; }\n.tutor-intro h1 { margin: 9px 0 13px; color: var(--color-navy); font-size: clamp(34px, 5vw, 53px); line-height: 1.12; }\n.tutor-intro p { margin: 0; color: var(--color-muted); line-height: 1.7; }\n.directory-layout { margin-top: 38px; display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 25px; align-items: start; }\napp-tutor-filters { position: sticky; top: 98px; }\n.results-header { min-height: 62px; display: flex; align-items: start; justify-content: space-between; }\n.results-header strong, .results-header span { display: block; }\n.results-header strong { color: var(--color-navy); font-size: 18px; }\n.results-header span { margin-top: 3px; color: var(--color-muted); font-size: 12px; }\n.tutor-list { display: grid; gap: 18px; }\n.state { min-height: 350px; padding: 40px; display: grid; place-items: center; align-content: center; text-align: center; border: 1px dashed #b8c9d6; border-radius: var(--radius-card); background: #fff; }\n.state h2 { margin: 12px 0 6px; color: var(--color-navy); font-size: 22px; }\n.state p { margin: 0 0 18px; color: var(--color-muted); }\n.state button { min-height: 44px; padding: 10px 17px; border: 0; border-radius: 9px; color: #fff; background: var(--color-primary); font-weight: 800; }\n.loader { width: 34px; height: 34px; border: 4px solid #d9e8f1; border-top-color: var(--color-primary); border-radius: 50%; animation: spin .75s linear infinite; }\n.pagination { margin-top: 24px; display: flex; align-items: center; justify-content: center; gap: 16px; }\n.pagination button { min-height: 42px; padding: 9px 14px; border: 1px solid var(--color-primary); border-radius: 8px; color: var(--color-primary); background: #fff; font-weight: 700; }\n.pagination button:disabled { opacity: .45; }\n.pagination span { color: var(--color-muted); font-size: 12px; }\n@keyframes spin { to { transform: rotate(360deg); } }\n\n@media (max-width: 820px) {\n  .tutors-page { padding-top: 42px; }\n  .tutor-intro, .directory-layout { width: min(calc(100% - var(--layout-gutter-mobile)), 1220px); }\n  .directory-layout { grid-template-columns: 1fr; gap: 16px; }\n  app-tutor-filters { position: static; }\n  .results-header { min-height: 55px; }\n}\n\n@media (max-width: 430px) { .state { min-height: 290px; padding: 24px 18px; } }\n"] }]
    }], () => [{ type: i1.TutorService }, { type: i2.ActivatedRoute }, { type: i2.Router }, { type: i0.DestroyRef }, { type: i3.Title }, { type: i3.Meta }, { type: Document, decorators: [{
                type: Inject,
                args: [DOCUMENT]
            }] }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(TutorsPageComponent, { className: "TutorsPageComponent", filePath: "src/app/pages/tutors-page/tutors-page.component.ts", lineNumber: 20 }); })();
