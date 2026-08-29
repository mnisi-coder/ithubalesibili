import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../../core/services/tutor-api.service";
import * as i2 from "@angular/forms";
const _c0 = a0 => ["/tutors", a0];
const _forTrack0 = ($index, $item) => $item.value;
const _forTrack1 = ($index, $item) => $item.id;
function AdminTutorListComponent_For_10_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 11);
    i0.ɵɵlistener("click", function AdminTutorListComponent_For_10_Template_button_click_0_listener() { const tab_r2 = i0.ɵɵrestoreView(_r1).$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.selectStatus(tab_r2.value)); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const tab_r2 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("active", ctx_r2.activeStatus === tab_r2.value);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(tab_r2.label);
} }
function AdminTutorListComponent_Conditional_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.errorMessage);
} }
function AdminTutorListComponent_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 9);
    i0.ɵɵtext(1, "Loading tutors\u2026");
    i0.ɵɵelementEnd();
} }
function AdminTutorListComponent_Conditional_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 9)(1, "strong");
    i0.ɵɵtext(2, "No tutors in this view.");
    i0.ɵɵelementEnd()();
} }
function AdminTutorListComponent_Conditional_20_For_19_Conditional_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small");
    i0.ɵɵtext(1, "Published");
    i0.ɵɵelementEnd();
} }
function AdminTutorListComponent_Conditional_20_For_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "span");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "td");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "td");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "td");
    i0.ɵɵtext(11);
    i0.ɵɵpipe(12, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "td")(14, "span", 12);
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(16, AdminTutorListComponent_Conditional_20_For_19_Conditional_16_Template, 2, 0, "small");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "td");
    i0.ɵɵtext(18);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "td")(20, "a", 13);
    i0.ɵɵtext(21, "Review");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const tutor_r4 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(tutor_r4.displayName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(tutor_r4.accountEmail);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r2.subjectNames(tutor_r4));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r2.location(tutor_r4));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(tutor_r4.submittedAt ? i0.ɵɵpipeBind2(12, 10, tutor_r4.submittedAt, "mediumDate") : "Not submitted");
    i0.ɵɵadvance(3);
    i0.ɵɵattribute("data-status", tutor_r4.verificationStatus);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(tutor_r4.verificationStatus.replace("_", " "));
    i0.ɵɵadvance();
    i0.ɵɵconditional(tutor_r4.isPublished ? 16 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", tutor_r4.profileCompletion, "%");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(13, _c0, tutor_r4.id));
} }
function AdminTutorListComponent_Conditional_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 10)(1, "table")(2, "thead")(3, "tr")(4, "th");
    i0.ɵɵtext(5, "Tutor");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "th");
    i0.ɵɵtext(7, "Subjects");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "th");
    i0.ɵɵtext(9, "Location");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "th");
    i0.ɵɵtext(11, "Submitted");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "th");
    i0.ɵɵtext(13, "Status");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "th");
    i0.ɵɵtext(15, "Completion");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(16, "th");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(17, "tbody");
    i0.ɵɵrepeaterCreate(18, AdminTutorListComponent_Conditional_20_For_19_Template, 22, 15, "tr", null, _forTrack1);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(18);
    i0.ɵɵrepeater(ctx_r2.tutors);
} }
export class AdminTutorListComponent {
    constructor(api) {
        this.api = api;
        this.tabs = [
            { label: 'All', value: 'ALL' }, { label: 'Needs review', value: 'SUBMITTED' }, { label: 'Approved', value: 'APPROVED' },
            { label: 'Needs changes', value: 'NEEDS_CHANGES' }, { label: 'Rejected', value: 'REJECTED' }, { label: 'Suspended', value: 'SUSPENDED' }
        ];
        this.search = new FormControl('', { nonNullable: true });
        this.activeStatus = 'ALL';
        this.tutors = [];
        this.total = 0;
        this.loading = true;
        this.errorMessage = '';
    }
    ngOnInit() { this.load(); }
    selectStatus(status) { this.activeStatus = status; this.load(); }
    load() { this.loading = true; this.errorMessage = ''; this.api.adminList(this.activeStatus, this.search.value).pipe(finalize(() => this.loading = false)).subscribe({ next: result => { this.tutors = result.items; this.total = result.total; }, error: () => this.errorMessage = 'Tutor records could not be loaded.' }); }
    subjectNames(tutor) { return tutor.subjects.slice(0, 2).map(subject => subject.name).join(', ') || 'Not set'; }
    location(tutor) { return [tutor.city, tutor.province].filter(Boolean).join(', ') || 'Not set'; }
    static { this.ɵfac = function AdminTutorListComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AdminTutorListComponent)(i0.ɵɵdirectiveInject(i1.TutorApiService)); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AdminTutorListComponent, selectors: [["app-admin-tutor-list"]], decls: 21, vars: 5, consts: [[1, "page-title"], [1, "toolbar"], ["aria-label", "Tutor status filters"], ["type", "button", 3, "active"], [3, "ngSubmit"], ["placeholder", "Search tutor or account email", 3, "formControl"], ["type", "submit"], [1, "count"], [1, "error"], [1, "state"], [1, "table-wrap"], ["type", "button", 3, "click"], [1, "badge"], [3, "routerLink"]], template: function AdminTutorListComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "span");
            i0.ɵɵtext(2, "Directory moderation");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "h1");
            i0.ɵɵtext(4, "Tutors");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p");
            i0.ɵɵtext(6, "Review submissions and control approval and publication separately.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "section", 1)(8, "nav", 2);
            i0.ɵɵrepeaterCreate(9, AdminTutorListComponent_For_10_Template, 2, 3, "button", 3, _forTrack0);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "form", 4);
            i0.ɵɵlistener("ngSubmit", function AdminTutorListComponent_Template_form_ngSubmit_11_listener() { return ctx.load(); });
            i0.ɵɵelement(12, "input", 5);
            i0.ɵɵelementStart(13, "button", 6);
            i0.ɵɵtext(14, "Search");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(15, "p", 7);
            i0.ɵɵtext(16);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(17, AdminTutorListComponent_Conditional_17_Template, 2, 1, "p", 8)(18, AdminTutorListComponent_Conditional_18_Template, 2, 0, "div", 9)(19, AdminTutorListComponent_Conditional_19_Template, 3, 0, "div", 9)(20, AdminTutorListComponent_Conditional_20_Template, 20, 0, "div", 10);
        } if (rf & 2) {
            i0.ɵɵadvance(9);
            i0.ɵɵrepeater(ctx.tabs);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("formControl", ctx.search);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate2("", ctx.total, " tutor ", ctx.total === 1 ? "profile" : "profiles", "");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.errorMessage ? 17 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.loading ? 18 : !ctx.tutors.length ? 19 : 20);
        } }, dependencies: [DatePipe, ReactiveFormsModule, i2.ɵNgNoValidate, i2.DefaultValueAccessor, i2.NgControlStatus, i2.NgControlStatusGroup, i2.FormControlDirective, RouterLink], styles: [".page-title[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#c45b13;font-size:11px;font-weight:900;letter-spacing:1.3px;text-transform:uppercase}.page-title[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:6px 0;color:#102b46;font-size:clamp(30px,4vw,44px)}.page-title[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:#657285}.toolbar[_ngcontent-%COMP%]{margin-top:26px;padding:16px;display:flex;align-items:center;justify-content:space-between;gap:18px;border:1px solid #d8e2e9;border-radius:12px;background:#fff}.toolbar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:5px}.toolbar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{padding:8px 10px;border:0;border-radius:7px;color:#5d6d7e;background:transparent;font-size:11px;font-weight:800}.toolbar[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%]{color:#fff;background:#102b46}.toolbar[_ngcontent-%COMP%]   form[_ngcontent-%COMP%]{display:flex;gap:6px}.toolbar[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{min-height:40px;padding:8px 11px;border:1px solid #ccd8e1;border-radius:8px}.toolbar[_ngcontent-%COMP%]   form[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{border:0;border-radius:8px;color:#fff;background:#0b5f93;font-weight:800}.count[_ngcontent-%COMP%]{color:#657285;font-size:12px}.table-wrap[_ngcontent-%COMP%]{overflow:auto;border:1px solid #d8e2e9;border-radius:12px;background:#fff}.table-wrap[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]{width:100%;min-width:950px;border-collapse:collapse}th[_ngcontent-%COMP%], td[_ngcontent-%COMP%]{padding:14px;text-align:left;border-bottom:1px solid #e4eaee;font-size:12px}th[_ngcontent-%COMP%]{color:#607083;background:#f5f7f9;font-size:10px;text-transform:uppercase}td[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], td[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], td[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{display:block}td[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:#102b46}td[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], td[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{margin-top:3px;color:#718092}td[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{padding:8px 11px;border-radius:7px;color:#fff;background:#0b5f93;text-decoration:none;font-weight:800}.badge[_ngcontent-%COMP%]{width:fit-content;padding:5px 7px;border-radius:999px;color:#684209!important;background:#fff0cd;font-size:10px;font-weight:900}.badge[data-status=\"APPROVED\"][_ngcontent-%COMP%]{color:#155b39!important;background:#e6f6ec}.badge[data-status=\"REJECTED\"][_ngcontent-%COMP%], .badge[data-status=\"SUSPENDED\"][_ngcontent-%COMP%]{color:#8b3027!important;background:#fbeae8}.state[_ngcontent-%COMP%]{min-height:250px;display:grid;place-items:center;border:1px dashed #b8c7d2;border-radius:12px;background:#fff;color:#607083}.error[_ngcontent-%COMP%]{padding:12px;color:#8b3027;background:#fbeae8}@media(max-width:800px){.toolbar[_ngcontent-%COMP%]{align-items:stretch;flex-direction:column}.toolbar[_ngcontent-%COMP%]   form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{min-width:0;flex:1}}"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AdminTutorListComponent, [{
        type: Component,
        args: [{ selector: 'app-admin-tutor-list', standalone: true, imports: [DatePipe, ReactiveFormsModule, RouterLink], template: "<section class=\"page-title\"><span>Directory moderation</span><h1>Tutors</h1><p>Review submissions and control approval and publication separately.</p></section>\n<section class=\"toolbar\"><nav aria-label=\"Tutor status filters\">@for(tab of tabs;track tab.value){<button type=\"button\" [class.active]=\"activeStatus===tab.value\" (click)=\"selectStatus(tab.value)\">{{tab.label}}</button>}</nav><form (ngSubmit)=\"load()\"><input [formControl]=\"search\" placeholder=\"Search tutor or account email\"><button type=\"submit\">Search</button></form></section>\n<p class=\"count\">{{total}} tutor {{total===1?'profile':'profiles'}}</p>\n@if(errorMessage){<p class=\"error\">{{errorMessage}}</p>}@if(loading){<div class=\"state\">Loading tutors\u2026</div>}@else if(!tutors.length){<div class=\"state\"><strong>No tutors in this view.</strong></div>}@else{\n<div class=\"table-wrap\"><table><thead><tr><th>Tutor</th><th>Subjects</th><th>Location</th><th>Submitted</th><th>Status</th><th>Completion</th><th></th></tr></thead><tbody>@for(tutor of tutors;track tutor.id){<tr><td><strong>{{tutor.displayName}}</strong><span>{{tutor.accountEmail}}</span></td><td>{{subjectNames(tutor)}}</td><td>{{location(tutor)}}</td><td>{{tutor.submittedAt ? (tutor.submittedAt | date:'mediumDate') : 'Not submitted'}}</td><td><span class=\"badge\" [attr.data-status]=\"tutor.verificationStatus\">{{tutor.verificationStatus.replace('_',' ')}}</span>@if(tutor.isPublished){<small>Published</small>}</td><td>{{tutor.profileCompletion}}%</td><td><a [routerLink]=\"['/tutors',tutor.id]\">Review</a></td></tr>}</tbody></table></div>}\n", styles: [".page-title span{color:#c45b13;font-size:11px;font-weight:900;letter-spacing:1.3px;text-transform:uppercase}.page-title h1{margin:6px 0;color:#102b46;font-size:clamp(30px,4vw,44px)}.page-title p{color:#657285}.toolbar{margin-top:26px;padding:16px;display:flex;align-items:center;justify-content:space-between;gap:18px;border:1px solid #d8e2e9;border-radius:12px;background:#fff}.toolbar nav{display:flex;flex-wrap:wrap;gap:5px}.toolbar nav button{padding:8px 10px;border:0;border-radius:7px;color:#5d6d7e;background:transparent;font-size:11px;font-weight:800}.toolbar nav button.active{color:#fff;background:#102b46}.toolbar form{display:flex;gap:6px}.toolbar input{min-height:40px;padding:8px 11px;border:1px solid #ccd8e1;border-radius:8px}.toolbar form button{border:0;border-radius:8px;color:#fff;background:#0b5f93;font-weight:800}.count{color:#657285;font-size:12px}.table-wrap{overflow:auto;border:1px solid #d8e2e9;border-radius:12px;background:#fff}.table-wrap table{width:100%;min-width:950px;border-collapse:collapse}th,td{padding:14px;text-align:left;border-bottom:1px solid #e4eaee;font-size:12px}th{color:#607083;background:#f5f7f9;font-size:10px;text-transform:uppercase}td strong,td span,td small{display:block}td strong{color:#102b46}td span,td small{margin-top:3px;color:#718092}td a{padding:8px 11px;border-radius:7px;color:#fff;background:#0b5f93;text-decoration:none;font-weight:800}.badge{width:fit-content;padding:5px 7px;border-radius:999px;color:#684209!important;background:#fff0cd;font-size:10px;font-weight:900}.badge[data-status=\"APPROVED\"]{color:#155b39!important;background:#e6f6ec}.badge[data-status=\"REJECTED\"],.badge[data-status=\"SUSPENDED\"]{color:#8b3027!important;background:#fbeae8}.state{min-height:250px;display:grid;place-items:center;border:1px dashed #b8c7d2;border-radius:12px;background:#fff;color:#607083}.error{padding:12px;color:#8b3027;background:#fbeae8}@media(max-width:800px){.toolbar{align-items:stretch;flex-direction:column}.toolbar form input{min-width:0;flex:1}}\n"] }]
    }], () => [{ type: i1.TutorApiService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AdminTutorListComponent, { className: "AdminTutorListComponent", filePath: "src/app/admin/tutors/admin-tutor-list.component.ts", lineNumber: 10 }); })();
//# sourceMappingURL=admin-tutor-list.component.js.map