import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
const _forTrack0 = ($index, $item) => $item.id;
function TutorFiltersComponent_For_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 10);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const subject_r1 = ctx.$implicit;
    i0.ɵɵproperty("value", subject_r1.slug);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(subject_r1.name);
} }
function TutorFiltersComponent_For_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 10);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const province_r2 = ctx.$implicit;
    i0.ɵɵproperty("value", province_r2.toLowerCase());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(province_r2);
} }
function TutorFiltersComponent_For_60_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 10);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const level_r3 = ctx.$implicit;
    i0.ɵɵproperty("value", level_r3.toLowerCase());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(level_r3);
} }
export class TutorFiltersComponent {
    fb = inject(FormBuilder);
    subjects = [];
    filters = {};
    filtersChange = new EventEmitter();
    drawerOpen = false;
    provinces = ['Eastern Cape', 'Free State', 'Gauteng', 'KwaZulu-Natal', 'Limpopo', 'Mpumalanga', 'North West', 'Northern Cape', 'Western Cape'];
    levels = ['Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12', 'Matric Rewrite', 'Matric Upgrade', 'Adult Education'];
    form = this.fb.nonNullable.group({
        q: [''], subject: [''], province: [''], city: [''], area: [''], mode: [''], level: [''],
        minRate: [null], maxRate: [null], sort: ['newest']
    });
    ngOnChanges(changes) {
        if (changes['filters']) {
            this.form.patchValue({
                q: this.filters.q ?? '', subject: this.filters.subject ?? '', province: this.filters.province ?? '',
                city: this.filters.city ?? '', area: this.filters.area ?? '', mode: this.filters.mode ?? '',
                level: this.filters.level ?? '', minRate: this.filters.minRate ?? null, maxRate: this.filters.maxRate ?? null,
                sort: this.filters.sort ?? 'newest'
            }, { emitEvent: false });
        }
    }
    apply() {
        this.filtersChange.emit(this.form.getRawValue());
        this.drawerOpen = false;
    }
    reset() {
        this.form.reset({ q: '', subject: '', province: '', city: '', area: '', mode: '', level: '', minRate: null, maxRate: null, sort: 'newest' });
        this.apply();
    }
    static ɵfac = function TutorFiltersComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || TutorFiltersComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: TutorFiltersComponent, selectors: [["app-tutor-filters"]], inputs: { subjects: "subjects", filters: "filters" }, outputs: { filtersChange: "filtersChange" }, features: [i0.ɵɵNgOnChangesFeature], decls: 88, vars: 6, consts: [["type", "button", 1, "mobile-filter-button", 3, "click"], [1, "filter-backdrop", 3, "click"], ["aria-label", "Tutor filters", 1, "filters"], [1, "filter-heading"], ["type", "button", "aria-label", "Close filters", 1, "close", 3, "click"], [3, "ngSubmit", "formGroup"], [1, "wide"], ["formControlName", "q", "placeholder", "Subject, tutor or area"], ["formControlName", "subject"], ["value", ""], [3, "value"], ["formControlName", "province"], ["formControlName", "city", "placeholder", "e.g. Soshanguve"], ["formControlName", "area", "placeholder", "Optional suburb or area"], ["formControlName", "mode"], ["value", "online"], ["value", "in-person"], ["value", "both"], ["formControlName", "level"], ["type", "number", "min", "0", "formControlName", "minRate", "placeholder", "R0"], ["type", "number", "min", "0", "formControlName", "maxRate", "placeholder", "Any"], ["formControlName", "sort"], ["value", "newest"], ["value", "name"], ["value", "rate_asc"], ["value", "rate_desc"], ["value", "experience_desc"], [1, "filter-actions", "wide"], ["type", "button", 1, "reset", 3, "click"], ["type", "submit", 1, "apply"]], template: function TutorFiltersComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "button", 0);
            i0.ɵɵlistener("click", function TutorFiltersComponent_Template_button_click_0_listener() { return ctx.drawerOpen = true; });
            i0.ɵɵtext(1, "Filters");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(2, "div", 1);
            i0.ɵɵlistener("click", function TutorFiltersComponent_Template_div_click_2_listener() { return ctx.drawerOpen = false; });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "aside", 2)(4, "div", 3)(5, "div")(6, "span");
            i0.ɵɵtext(7, "Refine results");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "h2");
            i0.ɵɵtext(9, "Find your tutor");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "button", 4);
            i0.ɵɵlistener("click", function TutorFiltersComponent_Template_button_click_10_listener() { return ctx.drawerOpen = false; });
            i0.ɵɵtext(11, "\u00D7");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(12, "form", 5);
            i0.ɵɵlistener("ngSubmit", function TutorFiltersComponent_Template_form_ngSubmit_12_listener() { return ctx.apply(); });
            i0.ɵɵelementStart(13, "label", 6)(14, "span");
            i0.ɵɵtext(15, "Keyword");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(16, "input", 7);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "label")(18, "span");
            i0.ɵɵtext(19, "Subject");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(20, "select", 8)(21, "option", 9);
            i0.ɵɵtext(22, "All subjects");
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(23, TutorFiltersComponent_For_24_Template, 2, 2, "option", 10, _forTrack0);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(25, "label")(26, "span");
            i0.ɵɵtext(27, "Province");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(28, "select", 11)(29, "option", 9);
            i0.ɵɵtext(30, "All provinces");
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(31, TutorFiltersComponent_For_32_Template, 2, 2, "option", 10, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(33, "label")(34, "span");
            i0.ɵɵtext(35, "City");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(36, "input", 12);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(37, "label")(38, "span");
            i0.ɵɵtext(39, "Area");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(40, "input", 13);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(41, "label")(42, "span");
            i0.ɵɵtext(43, "Lesson type");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(44, "select", 14)(45, "option", 9);
            i0.ɵɵtext(46, "Any lesson type");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(47, "option", 15);
            i0.ɵɵtext(48, "Online");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(49, "option", 16);
            i0.ɵɵtext(50, "In person");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(51, "option", 17);
            i0.ɵɵtext(52, "Online and in person");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(53, "label")(54, "span");
            i0.ɵɵtext(55, "Learner level");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(56, "select", 18)(57, "option", 9);
            i0.ɵɵtext(58, "All levels");
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(59, TutorFiltersComponent_For_60_Template, 2, 2, "option", 10, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(61, "label")(62, "span");
            i0.ɵɵtext(63, "Minimum rate");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(64, "input", 19);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(65, "label")(66, "span");
            i0.ɵɵtext(67, "Maximum rate");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(68, "input", 20);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(69, "label", 6)(70, "span");
            i0.ɵɵtext(71, "Sort by");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(72, "select", 21)(73, "option", 22);
            i0.ɵɵtext(74, "Recently approved");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(75, "option", 23);
            i0.ɵɵtext(76, "Tutor name");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(77, "option", 24);
            i0.ɵɵtext(78, "Lowest rate");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(79, "option", 25);
            i0.ɵɵtext(80, "Highest rate");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(81, "option", 26);
            i0.ɵɵtext(82, "Most experience");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(83, "div", 27)(84, "button", 28);
            i0.ɵɵlistener("click", function TutorFiltersComponent_Template_button_click_84_listener() { return ctx.reset(); });
            i0.ɵɵtext(85, "Clear");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(86, "button", 29);
            i0.ɵɵtext(87, "Show tutors");
            i0.ɵɵelementEnd()()()();
        } if (rf & 2) {
            i0.ɵɵattribute("aria-expanded", ctx.drawerOpen);
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("open", ctx.drawerOpen);
            i0.ɵɵadvance();
            i0.ɵɵclassProp("open", ctx.drawerOpen);
            i0.ɵɵadvance(9);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(11);
            i0.ɵɵrepeater(ctx.subjects);
            i0.ɵɵadvance(8);
            i0.ɵɵrepeater(ctx.provinces);
            i0.ɵɵadvance(28);
            i0.ɵɵrepeater(ctx.levels);
        } }, dependencies: [ReactiveFormsModule, i1.ɵNgNoValidate, i1.NgSelectOption, i1.ɵNgSelectMultipleOption, i1.DefaultValueAccessor, i1.NumberValueAccessor, i1.SelectControlValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.MinValidator, i1.FormGroupDirective, i1.FormControlName], styles: [".filters[_ngcontent-%COMP%] { padding: 22px; border: 1px solid var(--color-border); border-radius: var(--radius-card); background: #fff; box-shadow: var(--shadow-card); }\n.filter-heading[_ngcontent-%COMP%] { display: flex; align-items: center; justify-content: space-between; gap: 16px; }\n.filter-heading[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { color: var(--color-accent-dark); font-size: 10px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; }\n.filter-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin: 3px 0 0; color: var(--color-navy); font-size: 20px; }\n.close[_ngcontent-%COMP%], .mobile-filter-button[_ngcontent-%COMP%] { display: none; }\nform[_ngcontent-%COMP%] { margin-top: 18px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 13px; }\nlabel[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { margin-bottom: 6px; display: block; color: var(--color-navy); font-size: 11px; font-weight: 800; }\ninput[_ngcontent-%COMP%], select[_ngcontent-%COMP%] { width: 100%; min-height: 46px; padding: 10px 12px; border: 1px solid var(--color-border); border-radius: 9px; color: var(--color-text); background: #fff; font-size: 12px; }\n.wide[_ngcontent-%COMP%] { grid-column: 1 / -1; }\n.filter-actions[_ngcontent-%COMP%] { display: flex; gap: 9px; }\n.filter-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-height: 44px; flex: 1; border-radius: 9px; font-size: 12px; font-weight: 800; cursor: pointer; }\n.reset[_ngcontent-%COMP%] { color: var(--color-primary); border: 1px solid var(--color-primary); background: #fff; }\n.apply[_ngcontent-%COMP%] { color: #fff; border: 1px solid var(--color-primary); background: var(--color-primary); }\n.filter-backdrop[_ngcontent-%COMP%] { display: none; }\n\n@media (max-width: 820px) {\n  .mobile-filter-button[_ngcontent-%COMP%] { width: 100%; min-height: 48px; display: block; border: 0; border-radius: 10px; color: #fff; background: var(--color-primary); font-weight: 800; }\n  .filter-backdrop[_ngcontent-%COMP%] { position: fixed; inset: 0; z-index: 1100; display: block; visibility: hidden; background: rgba(7, 28, 46, .58); opacity: 0; transition: .2s; }\n  .filter-backdrop.open[_ngcontent-%COMP%] { visibility: visible; opacity: 1; }\n  .filters[_ngcontent-%COMP%] { position: fixed; inset: auto 0 0; z-index: 1101; max-height: 88dvh; overflow: auto; border-radius: 22px 22px 0 0; visibility: hidden; transform: translateY(100%); transition: .25s; }\n  .filters.open[_ngcontent-%COMP%] { visibility: visible; transform: translateY(0); }\n  .close[_ngcontent-%COMP%] { width: 42px; height: 42px; display: inline-grid; place-items: center; border: 0; border-radius: 50%; color: var(--color-navy); background: #edf3f7; font-size: 26px; }\n}\n\n@media (max-width: 430px) { form[_ngcontent-%COMP%] { grid-template-columns: 1fr; } .wide[_ngcontent-%COMP%] { grid-column: auto; } }"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(TutorFiltersComponent, [{
        type: Component,
        args: [{ selector: 'app-tutor-filters', standalone: true, imports: [ReactiveFormsModule], template: "<button class=\"mobile-filter-button\" type=\"button\" (click)=\"drawerOpen = true\" [attr.aria-expanded]=\"drawerOpen\">Filters</button>\n<div class=\"filter-backdrop\" [class.open]=\"drawerOpen\" (click)=\"drawerOpen = false\"></div>\n<aside class=\"filters\" [class.open]=\"drawerOpen\" aria-label=\"Tutor filters\">\n  <div class=\"filter-heading\">\n    <div><span>Refine results</span><h2>Find your tutor</h2></div>\n    <button type=\"button\" class=\"close\" (click)=\"drawerOpen = false\" aria-label=\"Close filters\">\u00D7</button>\n  </div>\n  <form [formGroup]=\"form\" (ngSubmit)=\"apply()\">\n    <label class=\"wide\"><span>Keyword</span><input formControlName=\"q\" placeholder=\"Subject, tutor or area\"></label>\n    <label><span>Subject</span><select formControlName=\"subject\"><option value=\"\">All subjects</option>@for (subject of subjects; track subject.id) {<option [value]=\"subject.slug\">{{ subject.name }}</option>}</select></label>\n    <label><span>Province</span><select formControlName=\"province\"><option value=\"\">All provinces</option>@for (province of provinces; track province) {<option [value]=\"province.toLowerCase()\">{{ province }}</option>}</select></label>\n    <label><span>City</span><input formControlName=\"city\" placeholder=\"e.g. Soshanguve\"></label>\n    <label><span>Area</span><input formControlName=\"area\" placeholder=\"Optional suburb or area\"></label>\n    <label><span>Lesson type</span><select formControlName=\"mode\"><option value=\"\">Any lesson type</option><option value=\"online\">Online</option><option value=\"in-person\">In person</option><option value=\"both\">Online and in person</option></select></label>\n    <label><span>Learner level</span><select formControlName=\"level\"><option value=\"\">All levels</option>@for (level of levels; track level) {<option [value]=\"level.toLowerCase()\">{{ level }}</option>}</select></label>\n    <label><span>Minimum rate</span><input type=\"number\" min=\"0\" formControlName=\"minRate\" placeholder=\"R0\"></label>\n    <label><span>Maximum rate</span><input type=\"number\" min=\"0\" formControlName=\"maxRate\" placeholder=\"Any\"></label>\n    <label class=\"wide\"><span>Sort by</span><select formControlName=\"sort\"><option value=\"newest\">Recently approved</option><option value=\"name\">Tutor name</option><option value=\"rate_asc\">Lowest rate</option><option value=\"rate_desc\">Highest rate</option><option value=\"experience_desc\">Most experience</option></select></label>\n    <div class=\"filter-actions wide\"><button class=\"reset\" type=\"button\" (click)=\"reset()\">Clear</button><button class=\"apply\" type=\"submit\">Show tutors</button></div>\n  </form>\n</aside>\n", styles: [".filters { padding: 22px; border: 1px solid var(--color-border); border-radius: var(--radius-card); background: #fff; box-shadow: var(--shadow-card); }\n.filter-heading { display: flex; align-items: center; justify-content: space-between; gap: 16px; }\n.filter-heading span { color: var(--color-accent-dark); font-size: 10px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; }\n.filter-heading h2 { margin: 3px 0 0; color: var(--color-navy); font-size: 20px; }\n.close, .mobile-filter-button { display: none; }\nform { margin-top: 18px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 13px; }\nlabel span { margin-bottom: 6px; display: block; color: var(--color-navy); font-size: 11px; font-weight: 800; }\ninput, select { width: 100%; min-height: 46px; padding: 10px 12px; border: 1px solid var(--color-border); border-radius: 9px; color: var(--color-text); background: #fff; font-size: 12px; }\n.wide { grid-column: 1 / -1; }\n.filter-actions { display: flex; gap: 9px; }\n.filter-actions button { min-height: 44px; flex: 1; border-radius: 9px; font-size: 12px; font-weight: 800; cursor: pointer; }\n.reset { color: var(--color-primary); border: 1px solid var(--color-primary); background: #fff; }\n.apply { color: #fff; border: 1px solid var(--color-primary); background: var(--color-primary); }\n.filter-backdrop { display: none; }\n\n@media (max-width: 820px) {\n  .mobile-filter-button { width: 100%; min-height: 48px; display: block; border: 0; border-radius: 10px; color: #fff; background: var(--color-primary); font-weight: 800; }\n  .filter-backdrop { position: fixed; inset: 0; z-index: 1100; display: block; visibility: hidden; background: rgba(7, 28, 46, .58); opacity: 0; transition: .2s; }\n  .filter-backdrop.open { visibility: visible; opacity: 1; }\n  .filters { position: fixed; inset: auto 0 0; z-index: 1101; max-height: 88dvh; overflow: auto; border-radius: 22px 22px 0 0; visibility: hidden; transform: translateY(100%); transition: .25s; }\n  .filters.open { visibility: visible; transform: translateY(0); }\n  .close { width: 42px; height: 42px; display: inline-grid; place-items: center; border: 0; border-radius: 50%; color: var(--color-navy); background: #edf3f7; font-size: 26px; }\n}\n\n@media (max-width: 430px) { form { grid-template-columns: 1fr; } .wide { grid-column: auto; } }\n"] }]
    }], null, { subjects: [{
            type: Input
        }], filters: [{
            type: Input
        }], filtersChange: [{
            type: Output
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(TutorFiltersComponent, { className: "TutorFiltersComponent", filePath: "src/app/components/tutor-filters/tutor-filters.component.ts", lineNumber: 12 }); })();
