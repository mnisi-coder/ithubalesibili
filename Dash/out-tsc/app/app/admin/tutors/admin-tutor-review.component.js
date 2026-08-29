import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
import * as i2 from "../../core/services/tutor-api.service";
import * as i3 from "@angular/forms";
const _c0 = () => ["SUBMITTED", "APPROVED"];
const _forTrack0 = ($index, $item) => $item.id;
function AdminTutorReviewComponent_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 1);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.message);
} }
function AdminTutorReviewComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.errorMessage);
} }
function AdminTutorReviewComponent_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 3);
    i0.ɵɵtext(1, "Loading tutor profile\u2026");
    i0.ɵɵelementEnd();
} }
function AdminTutorReviewComponent_Conditional_5_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 6);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("src", ctx_r0.tutor.profileImagePath, i0.ɵɵsanitizeUrl)("alt", ctx_r0.tutor.displayName);
} }
function AdminTutorReviewComponent_Conditional_5_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.tutor.displayName.slice(0, 1));
} }
function AdminTutorReviewComponent_Conditional_5_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "strong");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.tutor.headline);
} }
function AdminTutorReviewComponent_Conditional_5_Conditional_15_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 16);
    i0.ɵɵlistener("click", function AdminTutorReviewComponent_Conditional_5_Conditional_15_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.action(ctx_r0.tutor.isPublished ? "unpublish" : "publish")); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", !!ctx_r0.acting);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.tutor.isPublished ? "Unpublish" : "Publish");
} }
function AdminTutorReviewComponent_Conditional_5_For_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article")(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const subject_r3 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(subject_r3.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(subject_r3.levels.join(" \u00B7 "));
} }
function AdminTutorReviewComponent_Conditional_5_ForEmpty_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Not provided");
    i0.ɵɵelementEnd();
} }
function AdminTutorReviewComponent_Conditional_5_For_38_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const q_r4 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵtextInterpolate1("\u00B7 ", q_r4.yearCompleted, "");
} }
function AdminTutorReviewComponent_Conditional_5_For_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article")(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵtemplate(5, AdminTutorReviewComponent_Conditional_5_For_38_Conditional_5_Template, 1, 1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "small");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const q_r4 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(q_r4.qualificationName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", q_r4.institutionName, " ");
    i0.ɵɵadvance();
    i0.ɵɵconditional(q_r4.yearCompleted ? 5 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", q_r4.verificationStatus, " \u00B7 ", q_r4.isPublic ? "Public" : "Private", "");
} }
function AdminTutorReviewComponent_Conditional_5_ForEmpty_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Not provided");
    i0.ɵɵelementEnd();
} }
function AdminTutorReviewComponent_Conditional_5_Conditional_65_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.tutor.rateNote);
} }
function AdminTutorReviewComponent_Conditional_5_Conditional_94_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 17);
    i0.ɵɵlistener("click", function AdminTutorReviewComponent_Conditional_5_Conditional_94_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.action("approve")); });
    i0.ɵɵtext(1, "Approve");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 16);
    i0.ɵɵlistener("click", function AdminTutorReviewComponent_Conditional_5_Conditional_94_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.action("request-changes")); });
    i0.ɵɵtext(3, "Request changes");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 18);
    i0.ɵɵlistener("click", function AdminTutorReviewComponent_Conditional_5_Conditional_94_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.action("reject")); });
    i0.ɵɵtext(5, "Reject");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", !!ctx_r0.acting);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", !!ctx_r0.acting);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", !!ctx_r0.acting);
} }
function AdminTutorReviewComponent_Conditional_5_Conditional_95_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 18);
    i0.ɵɵlistener("click", function AdminTutorReviewComponent_Conditional_5_Conditional_95_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r6); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.action("suspend")); });
    i0.ɵɵtext(1, "Suspend");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", !!ctx_r0.acting);
} }
function AdminTutorReviewComponent_Conditional_5_Conditional_96_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "No moderation action is available from this state.");
    i0.ɵɵelementEnd();
} }
function AdminTutorReviewComponent_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 4)(1, "div", 5);
    i0.ɵɵtemplate(2, AdminTutorReviewComponent_Conditional_5_Conditional_2_Template, 1, 2, "img", 6)(3, AdminTutorReviewComponent_Conditional_5_Conditional_3_Template, 2, 1, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div")(5, "span", 7);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "h1");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "p");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(11, AdminTutorReviewComponent_Conditional_5_Conditional_11_Template, 2, 1, "strong");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "div", 8)(13, "span");
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(15, AdminTutorReviewComponent_Conditional_5_Conditional_15_Template, 2, 2, "button", 9);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "div", 10)(17, "div", 11)(18, "section")(19, "h2");
    i0.ɵɵtext(20, "Biography");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "p");
    i0.ɵɵtext(22);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(23, "section")(24, "h2");
    i0.ɵɵtext(25, "Teaching approach");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "p");
    i0.ɵɵtext(27);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(28, "section")(29, "h2");
    i0.ɵɵtext(30, "Subjects and learner levels");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(31, AdminTutorReviewComponent_Conditional_5_For_32_Template, 5, 2, "article", null, _forTrack0, false, AdminTutorReviewComponent_Conditional_5_ForEmpty_33_Template, 2, 0, "p");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "section")(35, "h2");
    i0.ɵɵtext(36, "Qualifications");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(37, AdminTutorReviewComponent_Conditional_5_For_38_Template, 8, 5, "article", null, _forTrack0, false, AdminTutorReviewComponent_Conditional_5_ForEmpty_39_Template, 2, 0, "p");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(40, "section")(41, "h2");
    i0.ɵɵtext(42, "Experience and lesson options");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(43, "dl")(44, "div")(45, "dt");
    i0.ɵɵtext(46, "Experience");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(47, "dd");
    i0.ɵɵtext(48);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(49, "div")(50, "dt");
    i0.ɵɵtext(51, "Mode");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(52, "dd");
    i0.ɵɵtext(53);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(54, "div")(55, "dt");
    i0.ɵɵtext(56, "Travel");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(57, "dd");
    i0.ɵɵtext(58);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(59, "div")(60, "dt");
    i0.ɵɵtext(61, "Rate");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(62, "dd");
    i0.ɵɵtext(63);
    i0.ɵɵpipe(64, "currency");
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(65, AdminTutorReviewComponent_Conditional_5_Conditional_65_Template, 2, 1, "p");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(66, "section")(67, "h2");
    i0.ɵɵtext(68, "Languages and availability");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(69, "p")(70, "b");
    i0.ɵɵtext(71, "Languages:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(72);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(73, "p")(74, "b");
    i0.ɵɵtext(75, "Availability:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(76);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(77, "section")(78, "h2");
    i0.ɵɵtext(79, "Public contact preferences");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(80, "p")(81, "b");
    i0.ɵɵtext(82, "Consent:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(83);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(84, "p");
    i0.ɵɵtext(85);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(86, "aside", 12)(87, "h2");
    i0.ɵɵtext(88, "Moderation");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(89, "label")(90, "span");
    i0.ɵɵtext(91, "Note / reason");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(92, "textarea", 13);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(93, "div", 14);
    i0.ɵɵtemplate(94, AdminTutorReviewComponent_Conditional_5_Conditional_94_Template, 6, 3)(95, AdminTutorReviewComponent_Conditional_5_Conditional_95_Template, 2, 1, "button", 15)(96, AdminTutorReviewComponent_Conditional_5_Conditional_96_Template, 2, 0, "p");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(97, "small");
    i0.ɵɵtext(98, "All actions are checked by PHP and written to the audit log. Admin notes never appear on the public profile.");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r0.tutor.profileImagePath ? 2 : 3);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.tutor.verificationStatus.replace("_", " "));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.tutor.displayName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", ctx_r0.tutor.accountEmail, " \u00B7 ", ctx_r0.location(ctx_r0.tutor), "");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.tutor.headline ? 11 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.tutor.isPublished ? "Published" : "Not published");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.tutor.verificationStatus === "APPROVED" ? 15 : -1);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(ctx_r0.tutor.profileDescription || "Not provided");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r0.tutor.teachingApproach || "Not provided");
    i0.ɵɵadvance(4);
    i0.ɵɵrepeater(ctx_r0.tutor.subjects);
    i0.ɵɵadvance(6);
    i0.ɵɵrepeater(ctx_r0.tutor.qualifications);
    i0.ɵɵadvance(11);
    i0.ɵɵtextInterpolate(ctx_r0.tutor.yearsExperience === null ? "Not provided" : ctx_r0.tutor.yearsExperience + " years");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate2("", ctx_r0.tutor.offersOnline ? "Online" : "", " ", ctx_r0.tutor.offersInPerson ? "In person" : "", "");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r0.tutor.travelRadiusKm ? ctx_r0.tutor.travelRadiusKm + " km" : "Not set");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r0.tutor.hourlyRate === null ? "Not provided" : i0.ɵɵpipeBind3(64, 28, ctx_r0.tutor.hourlyRate, "ZAR", "symbol-narrow"));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r0.tutor.rateNote ? 65 : -1);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.tutor.languages.join(", ") || "Not provided", "");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.tutor.availability.join(" \u00B7 ") || "Not provided", "");
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.tutor.contactConsent ? "Yes" : "No", "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate3("WhatsApp: ", ctx_r0.tutor.publicWhatsapp || "Disabled", " \u00B7 Phone: ", ctx_r0.tutor.publicPhone || "Disabled", " \u00B7 Email: ", ctx_r0.tutor.publicEmail || "Disabled", "");
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("formControl", ctx_r0.note);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r0.tutor.verificationStatus === "SUBMITTED" ? 94 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.tutor.verificationStatus === "APPROVED" ? 95 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(!i0.ɵɵpureFunction0(32, _c0).includes(ctx_r0.tutor.verificationStatus) ? 96 : -1);
} }
export class AdminTutorReviewComponent {
    constructor(route, api) {
        this.route = route;
        this.api = api;
        this.tutor = null;
        this.loading = true;
        this.acting = '';
        this.message = '';
        this.errorMessage = '';
        this.note = new FormControl('', { nonNullable: true });
    }
    ngOnInit() { this.api.adminGet(Number(this.route.snapshot.paramMap.get('id'))).pipe(finalize(() => this.loading = false)).subscribe({ next: tutor => { this.tutor = tutor; this.note.setValue(tutor.adminNotes ?? ''); }, error: () => this.errorMessage = 'Tutor profile could not be loaded.' }); }
    action(action) { if (!this.tutor)
        return; this.acting = action; this.message = ''; this.errorMessage = ''; this.api.adminAction(this.tutor.id, action, this.note.value).pipe(finalize(() => this.acting = '')).subscribe({ next: tutor => { this.tutor = tutor; this.message = `Action completed: ${action.replace('-', ' ')}.`; }, error: error => this.errorMessage = error?.error?.error?.message ?? 'The moderation action could not be completed.' }); }
    location(tutor) { return [tutor.area, tutor.city, tutor.province].filter(Boolean).join(', ') || 'Location not set'; }
    static { this.ɵfac = function AdminTutorReviewComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AdminTutorReviewComponent)(i0.ɵɵdirectiveInject(i1.ActivatedRoute), i0.ɵɵdirectiveInject(i2.TutorApiService)); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AdminTutorReviewComponent, selectors: [["app-admin-tutor-review"]], decls: 6, vars: 3, consts: [["routerLink", "/tutors", 1, "back"], [1, "notice", "success"], [1, "notice", "error"], [1, "state"], [1, "review-header"], [1, "portrait"], [3, "src", "alt"], [1, "badge"], [1, "publish"], ["type", "button", 3, "disabled"], [1, "review-layout"], [1, "details"], [1, "moderation"], ["rows", "7", "placeholder", "Tutor-facing feedback is required for changes or rejection. Internal reason is required for suspension.", 3, "formControl"], [1, "actions"], ["type", "button", 1, "danger", 3, "disabled"], ["type", "button", 3, "click", "disabled"], ["type", "button", 1, "approve", 3, "click", "disabled"], ["type", "button", 1, "danger", 3, "click", "disabled"]], template: function AdminTutorReviewComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "a", 0);
            i0.ɵɵtext(1, "\u2190 Tutor queue");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(2, AdminTutorReviewComponent_Conditional_2_Template, 2, 1, "p", 1)(3, AdminTutorReviewComponent_Conditional_3_Template, 2, 1, "p", 2)(4, AdminTutorReviewComponent_Conditional_4_Template, 2, 0, "div", 3)(5, AdminTutorReviewComponent_Conditional_5_Template, 99, 33);
        } if (rf & 2) {
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.message ? 2 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.errorMessage ? 3 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.loading ? 4 : ctx.tutor ? 5 : -1);
        } }, dependencies: [CurrencyPipe, ReactiveFormsModule, i3.DefaultValueAccessor, i3.NgControlStatus, i3.FormControlDirective, RouterLink], styles: [".back[_ngcontent-%COMP%]{display:inline-flex;margin-bottom:18px;color:#0b5f93;font-size:12px;font-weight:800;text-decoration:none}.notice[_ngcontent-%COMP%]{padding:12px 15px;border-radius:9px}.success[_ngcontent-%COMP%]{color:#155b39;background:#e8f6ed}.error[_ngcontent-%COMP%]{color:#8b3027;background:#fbeae8}.state[_ngcontent-%COMP%]{min-height:300px;display:grid;place-items:center}.review-header[_ngcontent-%COMP%]{padding:22px;display:grid;grid-template-columns:110px minmax(0,1fr) auto;gap:20px;align-items:center;border:1px solid #d8e2e9;border-radius:14px;background:#fff}.portrait[_ngcontent-%COMP%]{width:110px;height:125px;display:grid;place-items:center;overflow:hidden;border-radius:11px;color:#0b5f93;background:#dbe9f1;font-size:34px;font-weight:900}.portrait[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%;height:100%;object-fit:cover}.badge[_ngcontent-%COMP%]{padding:5px 8px;border-radius:999px;color:#6a440a;background:#fff0c8;font-size:10px;font-weight:900}.review-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:7px 0 5px;color:#102b46;font-size:30px}.review-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:#657285;font-size:12px}.publish[_ngcontent-%COMP%]{display:grid;gap:9px;text-align:center}.publish[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:11px}.publish[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{padding:9px 12px;border:0;border-radius:8px;color:#fff;background:#0b5f93;font-weight:800}.review-layout[_ngcontent-%COMP%]{margin-top:18px;display:grid;grid-template-columns:minmax(0,1fr) 310px;gap:18px;align-items:start}.details[_ngcontent-%COMP%]{display:grid;gap:13px}.details[_ngcontent-%COMP%]   section[_ngcontent-%COMP%], .moderation[_ngcontent-%COMP%]{padding:22px;border:1px solid #d8e2e9;border-radius:12px;background:#fff}.details[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .moderation[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0 0 12px;color:#102b46;font-size:18px}.details[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .details[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .details[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:#5f6f80;line-height:1.65}.details[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{margin-top:8px;padding:12px;display:grid;gap:3px;border-radius:8px;background:#f2f6f8}.details[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .details[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{font-size:12px}dl[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}dl[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{padding:11px;border-radius:8px;background:#f2f6f8}dt[_ngcontent-%COMP%]{color:#6c7b8b;font-size:10px;font-weight:900;text-transform:uppercase}dd[_ngcontent-%COMP%]{margin:4px 0 0}.moderation[_ngcontent-%COMP%]{position:sticky;top:88px}.moderation[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{margin-bottom:6px;display:block;font-size:11px;font-weight:800}.moderation[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]{width:100%;padding:11px;border:1px solid #cbd7df;border-radius:8px;resize:vertical}.actions[_ngcontent-%COMP%]{margin-top:13px;display:grid;gap:7px}.actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{min-height:42px;border:1px solid #d07931;border-radius:8px;color:#8c4511;background:#fff8f1;font-weight:800}.actions[_ngcontent-%COMP%]   .approve[_ngcontent-%COMP%]{color:#fff;border-color:#23724a;background:#23724a}.actions[_ngcontent-%COMP%]   .danger[_ngcontent-%COMP%]{color:#8b3027;border-color:#dca7a2;background:#fff}.moderation[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{margin-top:15px;display:block;color:#6e7d8d;line-height:1.55}@media(max-width:900px){.review-layout[_ngcontent-%COMP%]{grid-template-columns:1fr}.moderation[_ngcontent-%COMP%]{position:static}}@media(max-width:600px){.review-header[_ngcontent-%COMP%]{grid-template-columns:75px 1fr}.portrait[_ngcontent-%COMP%]{width:75px;height:90px}.publish[_ngcontent-%COMP%]{grid-column:1/-1}.review-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{font-size:24px}dl[_ngcontent-%COMP%]{grid-template-columns:1fr}}"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AdminTutorReviewComponent, [{
        type: Component,
        args: [{ selector: 'app-admin-tutor-review', standalone: true, imports: [CurrencyPipe, ReactiveFormsModule, RouterLink], template: "<a class=\"back\" routerLink=\"/tutors\">\u2190 Tutor queue</a>\n@if(message){<p class=\"notice success\">{{message}}</p>}@if(errorMessage){<p class=\"notice error\">{{errorMessage}}</p>}@if(loading){<div class=\"state\">Loading tutor profile\u2026</div>}@else if(tutor){\n<section class=\"review-header\"><div class=\"portrait\">@if(tutor.profileImagePath){<img [src]=\"tutor.profileImagePath\" [alt]=\"tutor.displayName\">}@else{<span>{{tutor.displayName.slice(0,1)}}</span>}</div><div><span class=\"badge\">{{tutor.verificationStatus.replace('_',' ')}}</span><h1>{{tutor.displayName}}</h1><p>{{tutor.accountEmail}} \u00B7 {{location(tutor)}}</p>@if(tutor.headline){<strong>{{tutor.headline}}</strong>}</div><div class=\"publish\"><span>{{tutor.isPublished?'Published':'Not published'}}</span>@if(tutor.verificationStatus==='APPROVED'){<button type=\"button\" (click)=\"action(tutor.isPublished?'unpublish':'publish')\" [disabled]=\"!!acting\">{{tutor.isPublished?'Unpublish':'Publish'}}</button>}</div></section>\n<div class=\"review-layout\"><div class=\"details\">\n  <section><h2>Biography</h2><p>{{tutor.profileDescription||'Not provided'}}</p></section><section><h2>Teaching approach</h2><p>{{tutor.teachingApproach||'Not provided'}}</p></section>\n  <section><h2>Subjects and learner levels</h2>@for(subject of tutor.subjects;track subject.id){<article><strong>{{subject.name}}</strong><span>{{subject.levels.join(' \u00B7 ')}}</span></article>}@empty{<p>Not provided</p>}</section>\n  <section><h2>Qualifications</h2>@for(q of tutor.qualifications;track q.id){<article><strong>{{q.qualificationName}}</strong><span>{{q.institutionName}} @if(q.yearCompleted){\u00B7 {{q.yearCompleted}}}</span><small>{{q.verificationStatus}} \u00B7 {{q.isPublic?'Public':'Private'}}</small></article>}@empty{<p>Not provided</p>}</section>\n  <section><h2>Experience and lesson options</h2><dl><div><dt>Experience</dt><dd>{{tutor.yearsExperience===null?'Not provided':tutor.yearsExperience+' years'}}</dd></div><div><dt>Mode</dt><dd>{{tutor.offersOnline?'Online':''}} {{tutor.offersInPerson?'In person':''}}</dd></div><div><dt>Travel</dt><dd>{{tutor.travelRadiusKm? tutor.travelRadiusKm+' km':'Not set'}}</dd></div><div><dt>Rate</dt><dd>{{tutor.hourlyRate===null?'Not provided':(tutor.hourlyRate|currency:'ZAR':'symbol-narrow')}}</dd></div></dl>@if(tutor.rateNote){<p>{{tutor.rateNote}}</p>}</section>\n  <section><h2>Languages and availability</h2><p><b>Languages:</b> {{tutor.languages.join(', ')||'Not provided'}}</p><p><b>Availability:</b> {{tutor.availability.join(' \u00B7 ')||'Not provided'}}</p></section>\n  <section><h2>Public contact preferences</h2><p><b>Consent:</b> {{tutor.contactConsent?'Yes':'No'}}</p><p>WhatsApp: {{tutor.publicWhatsapp||'Disabled'}} \u00B7 Phone: {{tutor.publicPhone||'Disabled'}} \u00B7 Email: {{tutor.publicEmail||'Disabled'}}</p></section>\n</div><aside class=\"moderation\"><h2>Moderation</h2><label><span>Note / reason</span><textarea rows=\"7\" [formControl]=\"note\" placeholder=\"Tutor-facing feedback is required for changes or rejection. Internal reason is required for suspension.\"></textarea></label><div class=\"actions\">@if(tutor.verificationStatus==='SUBMITTED'){<button class=\"approve\" type=\"button\" (click)=\"action('approve')\" [disabled]=\"!!acting\">Approve</button><button type=\"button\" (click)=\"action('request-changes')\" [disabled]=\"!!acting\">Request changes</button><button class=\"danger\" type=\"button\" (click)=\"action('reject')\" [disabled]=\"!!acting\">Reject</button>}@if(tutor.verificationStatus==='APPROVED'){<button class=\"danger\" type=\"button\" (click)=\"action('suspend')\" [disabled]=\"!!acting\">Suspend</button>}@if(!['SUBMITTED','APPROVED'].includes(tutor.verificationStatus)){<p>No moderation action is available from this state.</p>}</div><small>All actions are checked by PHP and written to the audit log. Admin notes never appear on the public profile.</small></aside></div>}\n", styles: [".back{display:inline-flex;margin-bottom:18px;color:#0b5f93;font-size:12px;font-weight:800;text-decoration:none}.notice{padding:12px 15px;border-radius:9px}.success{color:#155b39;background:#e8f6ed}.error{color:#8b3027;background:#fbeae8}.state{min-height:300px;display:grid;place-items:center}.review-header{padding:22px;display:grid;grid-template-columns:110px minmax(0,1fr) auto;gap:20px;align-items:center;border:1px solid #d8e2e9;border-radius:14px;background:#fff}.portrait{width:110px;height:125px;display:grid;place-items:center;overflow:hidden;border-radius:11px;color:#0b5f93;background:#dbe9f1;font-size:34px;font-weight:900}.portrait img{width:100%;height:100%;object-fit:cover}.badge{padding:5px 8px;border-radius:999px;color:#6a440a;background:#fff0c8;font-size:10px;font-weight:900}.review-header h1{margin:7px 0 5px;color:#102b46;font-size:30px}.review-header p{color:#657285;font-size:12px}.publish{display:grid;gap:9px;text-align:center}.publish span{font-size:11px}.publish button{padding:9px 12px;border:0;border-radius:8px;color:#fff;background:#0b5f93;font-weight:800}.review-layout{margin-top:18px;display:grid;grid-template-columns:minmax(0,1fr) 310px;gap:18px;align-items:start}.details{display:grid;gap:13px}.details section,.moderation{padding:22px;border:1px solid #d8e2e9;border-radius:12px;background:#fff}.details h2,.moderation h2{margin:0 0 12px;color:#102b46;font-size:18px}.details p,.details span,.details small{color:#5f6f80;line-height:1.65}.details article{margin-top:8px;padding:12px;display:grid;gap:3px;border-radius:8px;background:#f2f6f8}.details article span,.details article small{font-size:12px}dl{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}dl div{padding:11px;border-radius:8px;background:#f2f6f8}dt{color:#6c7b8b;font-size:10px;font-weight:900;text-transform:uppercase}dd{margin:4px 0 0}.moderation{position:sticky;top:88px}.moderation label span{margin-bottom:6px;display:block;font-size:11px;font-weight:800}.moderation textarea{width:100%;padding:11px;border:1px solid #cbd7df;border-radius:8px;resize:vertical}.actions{margin-top:13px;display:grid;gap:7px}.actions button{min-height:42px;border:1px solid #d07931;border-radius:8px;color:#8c4511;background:#fff8f1;font-weight:800}.actions .approve{color:#fff;border-color:#23724a;background:#23724a}.actions .danger{color:#8b3027;border-color:#dca7a2;background:#fff}.moderation small{margin-top:15px;display:block;color:#6e7d8d;line-height:1.55}@media(max-width:900px){.review-layout{grid-template-columns:1fr}.moderation{position:static}}@media(max-width:600px){.review-header{grid-template-columns:75px 1fr}.portrait{width:75px;height:90px}.publish{grid-column:1/-1}.review-header h1{font-size:24px}dl{grid-template-columns:1fr}}\n"] }]
    }], () => [{ type: i1.ActivatedRoute }, { type: i2.TutorApiService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AdminTutorReviewComponent, { className: "AdminTutorReviewComponent", filePath: "src/app/admin/tutors/admin-tutor-review.component.ts", lineNumber: 10 }); })();
//# sourceMappingURL=admin-tutor-review.component.js.map