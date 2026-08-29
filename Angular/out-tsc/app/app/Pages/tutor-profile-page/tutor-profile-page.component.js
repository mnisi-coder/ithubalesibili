import { CurrencyPipe, DOCUMENT } from '@angular/common';
import { Component, inject, Inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize, switchMap } from 'rxjs';
import { environment } from '../../../environments/environment';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
import * as i2 from "../../Services/tutor.service";
import * as i3 from "@angular/platform-browser";
import * as i4 from "@angular/forms";
const _forTrack0 = ($index, $item) => $item.id;
function TutorProfilePageComponent_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 1)(1, "h1");
    i0.ɵɵtext(2, "Loading tutor profile\u2026");
    i0.ɵɵelementEnd()();
} }
function TutorProfilePageComponent_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 1)(1, "h1");
    i0.ɵɵtext(2, "This tutor profile is not available.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4, "It may be awaiting review, unpublished, or no longer active.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "a", 3);
    i0.ɵɵtext(6, "Browse available tutors");
    i0.ɵɵelementEnd()();
} }
function TutorProfilePageComponent_Conditional_3_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "img", 26);
    i0.ɵɵlistener("error", function TutorProfilePageComponent_Conditional_3_Conditional_5_Template_img_error_0_listener() { i0.ɵɵrestoreView(_r2); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.imageFailed = true); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("src", ctx_r2.tutor.profileImageUrl, i0.ɵɵsanitizeUrl)("alt", ctx_r2.tutor.displayName);
} }
function TutorProfilePageComponent_Conditional_3_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.initials);
} }
function TutorProfilePageComponent_Conditional_3_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 9);
    i0.ɵɵtext(1, "\u2713 Profile reviewed");
    i0.ɵɵelementEnd();
} }
function TutorProfilePageComponent_Conditional_3_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 10);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.tutor.headline);
} }
function TutorProfilePageComponent_Conditional_3_For_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const subject_r4 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(subject_r4.name);
} }
function TutorProfilePageComponent_Conditional_3_Conditional_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 13);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.tutor.levels.join(" \u00B7 "));
} }
function TutorProfilePageComponent_Conditional_3_Conditional_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 15)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4, "/hour");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind4(3, 1, ctx_r2.tutor.hourlyRate, "ZAR", "symbol-narrow", "1.0-2"));
} }
function TutorProfilePageComponent_Conditional_3_Conditional_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 16);
    i0.ɵɵtext(1, "Contact the tutor for lesson rates.");
    i0.ɵɵelementEnd();
} }
function TutorProfilePageComponent_Conditional_3_Conditional_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "\u2713 Online lessons");
    i0.ɵɵelementEnd();
} }
function TutorProfilePageComponent_Conditional_3_Conditional_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "\u2713 In-person lessons");
    i0.ɵɵelementEnd();
} }
function TutorProfilePageComponent_Conditional_3_Conditional_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 17);
    i0.ɵɵtext(1, "WhatsApp tutor");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("href", ctx_r2.tutor.contact.whatsappUrl, i0.ɵɵsanitizeUrl);
} }
function TutorProfilePageComponent_Conditional_3_Conditional_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 18);
    i0.ɵɵtext(1, "Email tutor");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("href", "mailto:" + ctx_r2.tutor.contact.email, i0.ɵɵsanitizeUrl);
} }
function TutorProfilePageComponent_Conditional_3_Conditional_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 18);
    i0.ɵɵtext(1, "Call tutor");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("href", "tel:+" + ctx_r2.tutor.contact.phone, i0.ɵɵsanitizeUrl);
} }
function TutorProfilePageComponent_Conditional_3_Conditional_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small");
    i0.ɵɵtext(1, "This tutor has not enabled direct public contact.");
    i0.ɵɵelementEnd();
} }
function TutorProfilePageComponent_Conditional_3_Conditional_29_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section")(1, "h2");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p", 27);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("About ", ctx_r2.firstName, "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r2.tutor.profileDescription);
} }
function TutorProfilePageComponent_Conditional_3_For_35_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article")(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const subject_r5 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(subject_r5.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(subject_r5.levels.join(" \u00B7 "));
} }
function TutorProfilePageComponent_Conditional_3_Conditional_36_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section")(1, "h2");
    i0.ɵɵtext(2, "Teaching approach");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p", 27);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r2.tutor.teachingApproach);
} }
function TutorProfilePageComponent_Conditional_3_Conditional_37_For_5_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const qualification_r6 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵtextInterpolate1(" \u00B7 ", qualification_r6.yearCompleted, " ");
} }
function TutorProfilePageComponent_Conditional_3_Conditional_37_For_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article")(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵtemplate(5, TutorProfilePageComponent_Conditional_3_Conditional_37_For_5_Conditional_5_Template, 1, 1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "small");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const qualification_r6 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(qualification_r6.qualificationName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(qualification_r6.institutionName);
    i0.ɵɵadvance();
    i0.ɵɵconditional(qualification_r6.yearCompleted ? 5 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(qualification_r6.verified ? "Qualification reviewed" : "Not independently verified");
} }
function TutorProfilePageComponent_Conditional_3_Conditional_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section")(1, "h2");
    i0.ɵɵtext(2, "Qualifications");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 28);
    i0.ɵɵrepeaterCreate(4, TutorProfilePageComponent_Conditional_3_Conditional_37_For_5_Template, 8, 4, "article", null, _forTrack0);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵrepeater(ctx_r2.tutor.qualifications);
} }
function TutorProfilePageComponent_Conditional_3_Conditional_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section")(1, "h2");
    i0.ɵɵtext(2, "Experience");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate2("", ctx_r2.tutor.yearsExperience, " ", ctx_r2.tutor.yearsExperience === 1 ? "year" : "years", " of tutoring or teaching experience.");
} }
function TutorProfilePageComponent_Conditional_3_Conditional_39_For_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const level_r7 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(level_r7);
} }
function TutorProfilePageComponent_Conditional_3_Conditional_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section")(1, "h2");
    i0.ɵɵtext(2, "Who I can help");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 12);
    i0.ɵɵrepeaterCreate(4, TutorProfilePageComponent_Conditional_3_Conditional_39_For_5_Template, 2, 1, "span", null, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵrepeater(ctx_r2.tutor.levels);
} }
function TutorProfilePageComponent_Conditional_3_Conditional_44_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵtext(1, "Available online");
    i0.ɵɵelementEnd();
} }
function TutorProfilePageComponent_Conditional_3_Conditional_45_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Available in ", ctx_r2.tutor.area || ctx_r2.tutor.city || ctx_r2.tutor.province, "");
} }
function TutorProfilePageComponent_Conditional_3_Conditional_46_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Can travel up to ", ctx_r2.tutor.travelRadiusKm, " km");
} }
function TutorProfilePageComponent_Conditional_3_Conditional_47_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.tutor.rateNote);
} }
function TutorProfilePageComponent_Conditional_3_Conditional_48_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section")(1, "h2");
    i0.ɵɵtext(2, "Languages");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r2.tutor.languages == null ? null : ctx_r2.tutor.languages.join(" \u00B7 "));
} }
function TutorProfilePageComponent_Conditional_3_Conditional_49_For_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const slot_r8 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(slot_r8);
} }
function TutorProfilePageComponent_Conditional_3_Conditional_49_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section")(1, "h2");
    i0.ɵɵtext(2, "Availability");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ul");
    i0.ɵɵrepeaterCreate(4, TutorProfilePageComponent_Conditional_3_Conditional_49_For_5_Template, 2, 1, "li", null, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵrepeater(ctx_r2.tutor.availability);
} }
function TutorProfilePageComponent_Conditional_3_Conditional_58_Conditional_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 36);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.reportSuccess);
} }
function TutorProfilePageComponent_Conditional_3_Conditional_58_Conditional_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 37);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.reportError);
} }
function TutorProfilePageComponent_Conditional_3_Conditional_58_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 29);
    i0.ɵɵlistener("ngSubmit", function TutorProfilePageComponent_Conditional_3_Conditional_58_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r9); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.submitReport()); });
    i0.ɵɵelementStart(1, "h2");
    i0.ɵɵtext(2, "Report this profile");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4, "Do not include sensitive personal information.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "label")(6, "span");
    i0.ɵɵtext(7, "Reason");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(8, "input", 30);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "label")(10, "span");
    i0.ɵɵtext(11, "Details");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(12, "textarea", 31);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "div", 32)(14, "label")(15, "span");
    i0.ɵɵtext(16, "Your name (optional)");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(17, "input", 33);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "label")(19, "span");
    i0.ɵɵtext(20, "Your email (optional)");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(21, "input", 34);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "label")(23, "span");
    i0.ɵɵtext(24, "Your phone (optional)");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(25, "input", 35);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(26, TutorProfilePageComponent_Conditional_3_Conditional_58_Conditional_26_Template, 2, 1, "p", 36)(27, TutorProfilePageComponent_Conditional_3_Conditional_58_Conditional_27_Template, 2, 1, "p", 37);
    i0.ɵɵelementStart(28, "button", 38);
    i0.ɵɵtext(29);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("formGroup", ctx_r2.reportForm);
    i0.ɵɵadvance(26);
    i0.ɵɵconditional(ctx_r2.reportSuccess ? 26 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.reportError ? 27 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r2.reportSending);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.reportSending ? "Sending\u2026" : "Send report");
} }
function TutorProfilePageComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 2)(1, "a", 4);
    i0.ɵɵtext(2, "\u2190 Back to tutor search");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "section", 5)(4, "div", 6);
    i0.ɵɵtemplate(5, TutorProfilePageComponent_Conditional_3_Conditional_5_Template, 1, 2, "img", 7)(6, TutorProfilePageComponent_Conditional_3_Conditional_6_Template, 2, 1, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 8);
    i0.ɵɵtemplate(8, TutorProfilePageComponent_Conditional_3_Conditional_8_Template, 2, 0, "span", 9);
    i0.ɵɵelementStart(9, "h1");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(11, TutorProfilePageComponent_Conditional_3_Conditional_11_Template, 2, 1, "p", 10);
    i0.ɵɵelementStart(12, "p", 11);
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "div", 12);
    i0.ɵɵrepeaterCreate(15, TutorProfilePageComponent_Conditional_3_For_16_Template, 2, 1, "span", null, _forTrack0);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(17, TutorProfilePageComponent_Conditional_3_Conditional_17_Template, 2, 1, "p", 13);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "aside", 14);
    i0.ɵɵtemplate(19, TutorProfilePageComponent_Conditional_3_Conditional_19_Template, 5, 6, "p", 15)(20, TutorProfilePageComponent_Conditional_3_Conditional_20_Template, 2, 0, "p", 16)(21, TutorProfilePageComponent_Conditional_3_Conditional_21_Template, 2, 0, "span")(22, TutorProfilePageComponent_Conditional_3_Conditional_22_Template, 2, 0, "span")(23, TutorProfilePageComponent_Conditional_3_Conditional_23_Template, 2, 1, "a", 17)(24, TutorProfilePageComponent_Conditional_3_Conditional_24_Template, 2, 1, "a", 18)(25, TutorProfilePageComponent_Conditional_3_Conditional_25_Template, 2, 1, "a", 18)(26, TutorProfilePageComponent_Conditional_3_Conditional_26_Template, 2, 0, "small");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(27, "div", 19)(28, "div", 20);
    i0.ɵɵtemplate(29, TutorProfilePageComponent_Conditional_3_Conditional_29_Template, 5, 2, "section");
    i0.ɵɵelementStart(30, "section")(31, "h2");
    i0.ɵɵtext(32, "Subjects");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(33, "div", 21);
    i0.ɵɵrepeaterCreate(34, TutorProfilePageComponent_Conditional_3_For_35_Template, 5, 2, "article", null, _forTrack0);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(36, TutorProfilePageComponent_Conditional_3_Conditional_36_Template, 5, 1, "section")(37, TutorProfilePageComponent_Conditional_3_Conditional_37_Template, 6, 0, "section")(38, TutorProfilePageComponent_Conditional_3_Conditional_38_Template, 5, 2, "section")(39, TutorProfilePageComponent_Conditional_3_Conditional_39_Template, 6, 0, "section");
    i0.ɵɵelementStart(40, "section")(41, "h2");
    i0.ɵɵtext(42, "Lesson options");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(43, "ul");
    i0.ɵɵtemplate(44, TutorProfilePageComponent_Conditional_3_Conditional_44_Template, 2, 0, "li")(45, TutorProfilePageComponent_Conditional_3_Conditional_45_Template, 2, 1, "li")(46, TutorProfilePageComponent_Conditional_3_Conditional_46_Template, 2, 1, "li");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(47, TutorProfilePageComponent_Conditional_3_Conditional_47_Template, 2, 1, "p");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(48, TutorProfilePageComponent_Conditional_3_Conditional_48_Template, 5, 1, "section")(49, TutorProfilePageComponent_Conditional_3_Conditional_49_Template, 6, 0, "section");
    i0.ɵɵelementStart(50, "section", 22)(51, "h2");
    i0.ɵɵtext(52, "Trust & safety");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(53, "p");
    i0.ɵɵtext(54, "Second Chance reviews tutor profiles before publication. Learners should still confirm lesson arrangements, pricing and qualifications directly with the tutor before making commitments.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(55, "section", 23)(56, "button", 24);
    i0.ɵɵlistener("click", function TutorProfilePageComponent_Conditional_3_Template_button_click_56_listener() { i0.ɵɵrestoreView(_r1); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.reportOpen = !ctx_r2.reportOpen); });
    i0.ɵɵtext(57, "Report incorrect information");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(58, TutorProfilePageComponent_Conditional_3_Conditional_58_Template, 30, 5, "form", 25);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵconditional(ctx_r2.tutor.profileImageUrl && !ctx_r2.imageFailed ? 5 : 6);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r2.tutor.verifiedProfile ? 8 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r2.tutor.displayName);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.tutor.headline ? 11 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r2.location || "South Africa");
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r2.tutor.subjects);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r2.tutor.levels.length ? 17 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r2.tutor.hourlyRate !== null ? 19 : 20);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r2.tutor.offersOnline ? 21 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.tutor.offersInPerson ? 22 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.tutor.contact.whatsappUrl ? 23 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.tutor.contact.email ? 24 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.tutor.contact.phone ? 25 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(!ctx_r2.tutor.contact.whatsappUrl && !ctx_r2.tutor.contact.email && !ctx_r2.tutor.contact.phone ? 26 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r2.tutor.profileDescription ? 29 : -1);
    i0.ɵɵadvance(5);
    i0.ɵɵrepeater(ctx_r2.tutor.subjects);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r2.tutor.teachingApproach ? 36 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional((ctx_r2.tutor.qualifications == null ? null : ctx_r2.tutor.qualifications.length) ? 37 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.tutor.yearsExperience !== null ? 38 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.tutor.levels.length ? 39 : -1);
    i0.ɵɵadvance(5);
    i0.ɵɵconditional(ctx_r2.tutor.offersOnline ? 44 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.tutor.offersInPerson ? 45 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.tutor.travelRadiusKm ? 46 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.tutor.rateNote ? 47 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional((ctx_r2.tutor.languages == null ? null : ctx_r2.tutor.languages.length) ? 48 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional((ctx_r2.tutor.availability == null ? null : ctx_r2.tutor.availability.length) ? 49 : -1);
    i0.ɵɵadvance(9);
    i0.ɵɵconditional(ctx_r2.reportOpen ? 58 : -1);
} }
export class TutorProfilePageComponent {
    route;
    tutorService;
    destroyRef;
    title;
    meta;
    document;
    fb = inject(FormBuilder);
    tutor = null;
    loading = true;
    notFound = false;
    imageFailed = false;
    reportOpen = false;
    reportSending = false;
    reportSuccess = '';
    reportError = '';
    reportForm = this.fb.nonNullable.group({
        reason: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(120)]],
        message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(4000)]],
        contactName: ['', Validators.maxLength(120)],
        contactEmail: ['', Validators.email],
        contactPhone: ['', Validators.maxLength(30)]
    });
    constructor(route, tutorService, destroyRef, title, meta, document) {
        this.route = route;
        this.tutorService = tutorService;
        this.destroyRef = destroyRef;
        this.title = title;
        this.meta = meta;
        this.document = document;
    }
    ngOnInit() {
        this.route.paramMap.pipe(switchMap(params => this.tutorService.get(params.get('slug') ?? '')), finalize(() => this.loading = false), takeUntilDestroyed(this.destroyRef)).subscribe({
            next: tutor => { this.tutor = tutor; this.setMetadata(tutor); },
            error: () => { this.notFound = true; this.setNotFoundMetadata(); }
        });
    }
    submitReport() {
        if (!this.tutor || this.reportForm.invalid) {
            this.reportForm.markAllAsTouched();
            return;
        }
        this.reportSending = true;
        this.reportError = '';
        this.tutorService.report({ tutorProfileId: this.tutor.id, ...this.reportForm.getRawValue() }).pipe(finalize(() => this.reportSending = false), takeUntilDestroyed(this.destroyRef)).subscribe({
            next: response => { this.reportSuccess = response.message; this.reportForm.reset(); },
            error: () => this.reportError = 'The report could not be sent. Please try again.'
        });
    }
    get initials() {
        return (this.tutor?.displayName ?? '').split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
    }
    get location() {
        return [this.tutor?.area, this.tutor?.city, this.tutor?.province].filter(Boolean).join(', ');
    }
    get firstName() {
        return this.tutor?.displayName.split(/\s+/)[0] ?? 'the tutor';
    }
    setMetadata(tutor) {
        const subject = tutor.subjects[0]?.name ?? 'Education';
        const location = tutor.city || tutor.province || 'South Africa';
        const pageTitle = `${tutor.displayName} – ${subject} Tutor in ${location} | Second Chance South Africa`;
        const description = tutor.headline || `View ${tutor.displayName}'s reviewed tutor profile, subjects, learner levels and lesson options.`;
        this.title.setTitle(pageTitle);
        this.meta.updateTag({ name: 'description', content: description });
        this.meta.updateTag({ property: 'og:title', content: pageTitle });
        this.meta.updateTag({ property: 'og:description', content: description });
        this.meta.updateTag({ property: 'og:type', content: 'profile' });
        if (tutor.profileImageUrl)
            this.meta.updateTag({ property: 'og:image', content: tutor.profileImageUrl });
        this.setCanonical(`${environment.publicSiteUrl}/tutors/${tutor.slug}`);
    }
    setNotFoundMetadata() {
        this.title.setTitle('Tutor profile unavailable | Second Chance South Africa');
        this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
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
    static ɵfac = function TutorProfilePageComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || TutorProfilePageComponent)(i0.ɵɵdirectiveInject(i1.ActivatedRoute), i0.ɵɵdirectiveInject(i2.TutorService), i0.ɵɵdirectiveInject(i0.DestroyRef), i0.ɵɵdirectiveInject(i3.Title), i0.ɵɵdirectiveInject(i3.Meta), i0.ɵɵdirectiveInject(DOCUMENT)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: TutorProfilePageComponent, selectors: [["app-tutor-profile-page"]], decls: 4, vars: 1, consts: [[1, "profile-page"], [1, "profile-state"], [1, "profile-shell"], ["routerLink", "/tutors"], ["routerLink", "/tutors", 1, "back-link"], [1, "profile-hero"], [1, "profile-photo"], [3, "src", "alt"], [1, "hero-copy"], [1, "verified"], [1, "headline"], [1, "location"], [1, "chips"], [1, "levels"], [1, "contact-card"], [1, "rate"], [1, "rate-note"], ["target", "_blank", "rel", "noopener noreferrer", 1, "primary", 3, "href"], [3, "href"], [1, "profile-content"], [1, "profile-main"], [1, "subject-grid"], [1, "trust"], [1, "report-section"], ["type", "button", 1, "report-toggle", 3, "click"], [3, "formGroup"], [3, "error", "src", "alt"], [1, "long-copy"], [1, "detail-list"], [3, "ngSubmit", "formGroup"], ["formControlName", "reason", "placeholder", "What is the concern?"], ["formControlName", "message", "rows", "5"], [1, "report-grid"], ["formControlName", "contactName"], ["type", "email", "formControlName", "contactEmail"], ["formControlName", "contactPhone"], [1, "success"], [1, "error"], ["type", "submit", 1, "submit-report", 3, "disabled"]], template: function TutorProfilePageComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main", 0);
            i0.ɵɵtemplate(1, TutorProfilePageComponent_Conditional_1_Template, 3, 0, "section", 1)(2, TutorProfilePageComponent_Conditional_2_Template, 7, 0, "section", 1)(3, TutorProfilePageComponent_Conditional_3_Template, 59, 25, "div", 2);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.loading ? 1 : ctx.notFound || !ctx.tutor ? 2 : 3);
        } }, dependencies: [CurrencyPipe, ReactiveFormsModule, i4.ɵNgNoValidate, i4.DefaultValueAccessor, i4.NgControlStatus, i4.NgControlStatusGroup, i4.FormGroupDirective, i4.FormControlName, RouterLink], styles: [".profile-page[_ngcontent-%COMP%] { min-height: 100vh; padding: 34px 0 82px; }\n.profile-shell[_ngcontent-%COMP%], .profile-state[_ngcontent-%COMP%] { width: min(calc(100% - var(--layout-gutter)), 1180px); margin-inline: auto; }\n.back-link[_ngcontent-%COMP%] { display: inline-flex; margin-bottom: 20px; color: var(--color-primary); font-size: 13px; font-weight: 800; text-decoration: none; }\n.profile-hero[_ngcontent-%COMP%] { padding: 28px; display: grid; grid-template-columns: 210px minmax(0, 1fr) 275px; gap: 28px; border: 1px solid var(--color-border); border-radius: 22px; background: #fff; box-shadow: var(--shadow-card); }\n.profile-photo[_ngcontent-%COMP%] { min-height: 250px; display: grid; place-items: center; overflow: hidden; border-radius: 16px; color: var(--color-primary); background: #dceaf3; font-size: 48px; font-weight: 800; }\n.profile-photo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] { width: 100%; height: 100%; object-fit: cover; }\n.verified[_ngcontent-%COMP%] { color: #14643f; font-size: 12px; font-weight: 800; }\n.hero-copy[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { margin: 8px 0; color: var(--color-navy); font-size: clamp(30px, 4vw, 43px); }\n.headline[_ngcontent-%COMP%] { margin: 0; max-width: 620px; font-size: 17px; line-height: 1.55; }\n.location[_ngcontent-%COMP%], .levels[_ngcontent-%COMP%] { color: var(--color-muted); font-size: 13px; }\n.chips[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: 8px; }\n.chips[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { padding: 7px 10px; border-radius: 999px; color: var(--color-primary-dark); background: var(--color-primary-soft); font-size: 12px; font-weight: 700; }\n.contact-card[_ngcontent-%COMP%] { padding: 20px; display: flex; flex-direction: column; align-items: stretch; gap: 9px; border-radius: 14px; color: #fff; background: var(--color-navy); }\n.contact-card[_ngcontent-%COMP%]   .rate[_ngcontent-%COMP%] { margin: 0 0 5px; }.contact-card[_ngcontent-%COMP%]   .rate[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size: 29px; }.contact-card[_ngcontent-%COMP%]   .rate-note[_ngcontent-%COMP%] { margin: 0; }\n.contact-card[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%], .contact-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { font-size: 12px; color: #dce7ef; }\n.contact-card[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] { min-height: 45px; margin-top: 5px; padding: 10px 13px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid #8396a7; border-radius: 9px; color: #fff; font-size: 12px; font-weight: 800; text-decoration: none; }\n.contact-card[_ngcontent-%COMP%]   a.primary[_ngcontent-%COMP%] { color: #173526; border-color: #8ed0aa; background: #eefaf4; }\n.profile-content[_ngcontent-%COMP%] { width: calc(100% - 303px); margin-top: 28px; }\n.profile-main[_ngcontent-%COMP%] { display: grid; gap: 18px; }\n.profile-main[_ngcontent-%COMP%]    > section[_ngcontent-%COMP%] { padding: 27px; border: 1px solid var(--color-border); border-radius: 16px; background: #fff; }\n.profile-main[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin: 0 0 13px; color: var(--color-navy); font-size: 22px; }\n.profile-main[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .profile-main[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] { color: #435167; line-height: 1.75; }\n.long-copy[_ngcontent-%COMP%] { white-space: pre-line; }\n.subject-grid[_ngcontent-%COMP%], .detail-list[_ngcontent-%COMP%] { display: grid; gap: 10px; }\n.subject-grid[_ngcontent-%COMP%] { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.subject-grid[_ngcontent-%COMP%]   article[_ngcontent-%COMP%], .detail-list[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] { padding: 15px; display: grid; gap: 5px; border-radius: 10px; background: #f3f7fa; }\n.subject-grid[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .detail-list[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .detail-list[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color: var(--color-muted); font-size: 12px; }\n.trust[_ngcontent-%COMP%] { border-left: 4px solid var(--color-accent) !important; }\n.report-toggle[_ngcontent-%COMP%] { padding: 0; border: 0; color: #8b2f24; background: transparent; font-weight: 800; cursor: pointer; }\n.report-section[_ngcontent-%COMP%]   form[_ngcontent-%COMP%] { margin-top: 22px; padding-top: 22px; display: grid; gap: 14px; border-top: 1px solid var(--color-border); }\n.report-section[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { margin-bottom: 6px; display: block; font-size: 12px; font-weight: 800; }\n.report-section[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .report-section[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] { width: 100%; padding: 12px; border: 1px solid var(--color-border); border-radius: 9px; }\n.report-grid[_ngcontent-%COMP%] { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\n.submit-report[_ngcontent-%COMP%] { width: fit-content; min-height: 44px; padding: 10px 18px; border: 0; border-radius: 9px; color: #fff; background: #8b2f24; font-weight: 800; }\n.success[_ngcontent-%COMP%] { color: #14643f !important; }.error[_ngcontent-%COMP%] { color: #9f2e22 !important; }\n.profile-state[_ngcontent-%COMP%] { min-height: 500px; display: grid; place-items: center; align-content: center; text-align: center; }\n.profile-state[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { color: var(--color-navy); }.profile-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { color: var(--color-muted); }.profile-state[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] { padding: 12px 18px; border-radius: 9px; color: #fff; background: var(--color-primary); text-decoration: none; font-weight: 800; }\n\n@media (max-width: 980px) {\n  .profile-hero[_ngcontent-%COMP%] { grid-template-columns: 170px minmax(0, 1fr); }\n  .contact-card[_ngcontent-%COMP%] { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, 1fr); align-items: center; }\n  .contact-card[_ngcontent-%COMP%]   .rate[_ngcontent-%COMP%], .contact-card[_ngcontent-%COMP%]   .rate-note[_ngcontent-%COMP%] { grid-column: 1 / -1; }\n  .profile-content[_ngcontent-%COMP%] { width: 100%; }\n}\n@media (max-width: 650px) {\n  .profile-page[_ngcontent-%COMP%] { padding-top: 24px; }\n  .profile-shell[_ngcontent-%COMP%], .profile-state[_ngcontent-%COMP%] { width: min(calc(100% - var(--layout-gutter-mobile)), 1180px); }\n  .profile-hero[_ngcontent-%COMP%] { padding: 18px; grid-template-columns: 88px minmax(0, 1fr); gap: 17px; }\n  .profile-photo[_ngcontent-%COMP%] { min-height: 112px; border-radius: 12px; font-size: 24px; }\n  .hero-copy[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { font-size: 26px; }\n  .headline[_ngcontent-%COMP%] { font-size: 14px; }\n  .contact-card[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\n  .contact-card[_ngcontent-%COMP%]   .rate[_ngcontent-%COMP%], .contact-card[_ngcontent-%COMP%]   .rate-note[_ngcontent-%COMP%] { grid-column: auto; }\n  .profile-main[_ngcontent-%COMP%]    > section[_ngcontent-%COMP%] { padding: 20px; }\n  .subject-grid[_ngcontent-%COMP%], .report-grid[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\n}\n@media (max-width: 390px) { .profile-hero[_ngcontent-%COMP%] { grid-template-columns: 1fr; } .profile-photo[_ngcontent-%COMP%] { min-height: 230px; } }"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(TutorProfilePageComponent, [{
        type: Component,
        args: [{ selector: 'app-tutor-profile-page', standalone: true, imports: [CurrencyPipe, ReactiveFormsModule, RouterLink], template: "<main class=\"profile-page\">\n  @if (loading) {\n    <section class=\"profile-state\"><h1>Loading tutor profile\u2026</h1></section>\n  } @else if (notFound || !tutor) {\n    <section class=\"profile-state\"><h1>This tutor profile is not available.</h1><p>It may be awaiting review, unpublished, or no longer active.</p><a routerLink=\"/tutors\">Browse available tutors</a></section>\n  } @else {\n    <div class=\"profile-shell\">\n      <a class=\"back-link\" routerLink=\"/tutors\">\u2190 Back to tutor search</a>\n      <section class=\"profile-hero\">\n        <div class=\"profile-photo\">\n          @if (tutor.profileImageUrl && !imageFailed) { <img [src]=\"tutor.profileImageUrl\" [alt]=\"tutor.displayName\" (error)=\"imageFailed = true\"> }\n          @else { <span>{{ initials }}</span> }\n        </div>\n        <div class=\"hero-copy\">\n          @if (tutor.verifiedProfile) { <span class=\"verified\">\u2713 Profile reviewed</span> }\n          <h1>{{ tutor.displayName }}</h1>\n          @if (tutor.headline) { <p class=\"headline\">{{ tutor.headline }}</p> }\n          <p class=\"location\">{{ location || 'South Africa' }}</p>\n          <div class=\"chips\">@for (subject of tutor.subjects; track subject.id) { <span>{{ subject.name }}</span> }</div>\n          @if (tutor.levels.length) { <p class=\"levels\">{{ tutor.levels.join(' \u00B7 ') }}</p> }\n        </div>\n        <aside class=\"contact-card\">\n          @if (tutor.hourlyRate !== null) { <p class=\"rate\"><strong>{{ tutor.hourlyRate | currency:'ZAR':'symbol-narrow':'1.0-2' }}</strong>/hour</p> }\n          @else { <p class=\"rate-note\">Contact the tutor for lesson rates.</p> }\n          @if (tutor.offersOnline) { <span>\u2713 Online lessons</span> }\n          @if (tutor.offersInPerson) { <span>\u2713 In-person lessons</span> }\n          @if (tutor.contact.whatsappUrl) { <a class=\"primary\" [href]=\"tutor.contact.whatsappUrl\" target=\"_blank\" rel=\"noopener noreferrer\">WhatsApp tutor</a> }\n          @if (tutor.contact.email) { <a [href]=\"'mailto:' + tutor.contact.email\">Email tutor</a> }\n          @if (tutor.contact.phone) { <a [href]=\"'tel:+' + tutor.contact.phone\">Call tutor</a> }\n          @if (!tutor.contact.whatsappUrl && !tutor.contact.email && !tutor.contact.phone) { <small>This tutor has not enabled direct public contact.</small> }\n        </aside>\n      </section>\n\n      <div class=\"profile-content\">\n        <div class=\"profile-main\">\n          @if (tutor.profileDescription) { <section><h2>About {{ firstName }}</h2><p class=\"long-copy\">{{ tutor.profileDescription }}</p></section> }\n          <section><h2>Subjects</h2><div class=\"subject-grid\">@for (subject of tutor.subjects; track subject.id) { <article><strong>{{ subject.name }}</strong><span>{{ subject.levels.join(' \u00B7 ') }}</span></article> }</div></section>\n          @if (tutor.teachingApproach) { <section><h2>Teaching approach</h2><p class=\"long-copy\">{{ tutor.teachingApproach }}</p></section> }\n          @if (tutor.qualifications?.length) { <section><h2>Qualifications</h2><div class=\"detail-list\">@for (qualification of tutor.qualifications; track qualification.id) { <article><strong>{{ qualification.qualificationName }}</strong><span>{{ qualification.institutionName }}@if (qualification.yearCompleted) { \u00B7 {{ qualification.yearCompleted }} }</span><small>{{ qualification.verified ? 'Qualification reviewed' : 'Not independently verified' }}</small></article> }</div></section> }\n          @if (tutor.yearsExperience !== null) { <section><h2>Experience</h2><p>{{ tutor.yearsExperience }} {{ tutor.yearsExperience === 1 ? 'year' : 'years' }} of tutoring or teaching experience.</p></section> }\n          @if (tutor.levels.length) { <section><h2>Who I can help</h2><div class=\"chips\">@for (level of tutor.levels; track level) { <span>{{ level }}</span> }</div></section> }\n          <section><h2>Lesson options</h2><ul>@if (tutor.offersOnline) { <li>Available online</li> }@if (tutor.offersInPerson) { <li>Available in {{ tutor.area || tutor.city || tutor.province }}</li> }@if (tutor.travelRadiusKm) { <li>Can travel up to {{ tutor.travelRadiusKm }} km</li> }</ul>@if (tutor.rateNote) { <p>{{ tutor.rateNote }}</p> }</section>\n          @if (tutor.languages?.length) { <section><h2>Languages</h2><p>{{ tutor.languages?.join(' \u00B7 ') }}</p></section> }\n          @if (tutor.availability?.length) { <section><h2>Availability</h2><ul>@for (slot of tutor.availability; track slot) { <li>{{ slot }}</li> }</ul></section> }\n          <section class=\"trust\"><h2>Trust & safety</h2><p>Second Chance reviews tutor profiles before publication. Learners should still confirm lesson arrangements, pricing and qualifications directly with the tutor before making commitments.</p></section>\n          <section class=\"report-section\">\n            <button type=\"button\" class=\"report-toggle\" (click)=\"reportOpen = !reportOpen\">Report incorrect information</button>\n            @if (reportOpen) {\n              <form [formGroup]=\"reportForm\" (ngSubmit)=\"submitReport()\">\n                <h2>Report this profile</h2><p>Do not include sensitive personal information.</p>\n                <label><span>Reason</span><input formControlName=\"reason\" placeholder=\"What is the concern?\"></label>\n                <label><span>Details</span><textarea formControlName=\"message\" rows=\"5\"></textarea></label>\n                <div class=\"report-grid\"><label><span>Your name (optional)</span><input formControlName=\"contactName\"></label><label><span>Your email (optional)</span><input type=\"email\" formControlName=\"contactEmail\"></label><label><span>Your phone (optional)</span><input formControlName=\"contactPhone\"></label></div>\n                @if (reportSuccess) { <p class=\"success\">{{ reportSuccess }}</p> }\n                @if (reportError) { <p class=\"error\">{{ reportError }}</p> }\n                <button class=\"submit-report\" type=\"submit\" [disabled]=\"reportSending\">{{ reportSending ? 'Sending\u2026' : 'Send report' }}</button>\n              </form>\n            }\n          </section>\n        </div>\n      </div>\n    </div>\n  }\n</main>\n", styles: [".profile-page { min-height: 100vh; padding: 34px 0 82px; }\n.profile-shell, .profile-state { width: min(calc(100% - var(--layout-gutter)), 1180px); margin-inline: auto; }\n.back-link { display: inline-flex; margin-bottom: 20px; color: var(--color-primary); font-size: 13px; font-weight: 800; text-decoration: none; }\n.profile-hero { padding: 28px; display: grid; grid-template-columns: 210px minmax(0, 1fr) 275px; gap: 28px; border: 1px solid var(--color-border); border-radius: 22px; background: #fff; box-shadow: var(--shadow-card); }\n.profile-photo { min-height: 250px; display: grid; place-items: center; overflow: hidden; border-radius: 16px; color: var(--color-primary); background: #dceaf3; font-size: 48px; font-weight: 800; }\n.profile-photo img { width: 100%; height: 100%; object-fit: cover; }\n.verified { color: #14643f; font-size: 12px; font-weight: 800; }\n.hero-copy h1 { margin: 8px 0; color: var(--color-navy); font-size: clamp(30px, 4vw, 43px); }\n.headline { margin: 0; max-width: 620px; font-size: 17px; line-height: 1.55; }\n.location, .levels { color: var(--color-muted); font-size: 13px; }\n.chips { display: flex; flex-wrap: wrap; gap: 8px; }\n.chips span { padding: 7px 10px; border-radius: 999px; color: var(--color-primary-dark); background: var(--color-primary-soft); font-size: 12px; font-weight: 700; }\n.contact-card { padding: 20px; display: flex; flex-direction: column; align-items: stretch; gap: 9px; border-radius: 14px; color: #fff; background: var(--color-navy); }\n.contact-card .rate { margin: 0 0 5px; }.contact-card .rate strong { font-size: 29px; }.contact-card .rate-note { margin: 0; }\n.contact-card > span, .contact-card small { font-size: 12px; color: #dce7ef; }\n.contact-card a { min-height: 45px; margin-top: 5px; padding: 10px 13px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid #8396a7; border-radius: 9px; color: #fff; font-size: 12px; font-weight: 800; text-decoration: none; }\n.contact-card a.primary { color: #173526; border-color: #8ed0aa; background: #eefaf4; }\n.profile-content { width: calc(100% - 303px); margin-top: 28px; }\n.profile-main { display: grid; gap: 18px; }\n.profile-main > section { padding: 27px; border: 1px solid var(--color-border); border-radius: 16px; background: #fff; }\n.profile-main h2 { margin: 0 0 13px; color: var(--color-navy); font-size: 22px; }\n.profile-main p, .profile-main li { color: #435167; line-height: 1.75; }\n.long-copy { white-space: pre-line; }\n.subject-grid, .detail-list { display: grid; gap: 10px; }\n.subject-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.subject-grid article, .detail-list article { padding: 15px; display: grid; gap: 5px; border-radius: 10px; background: #f3f7fa; }\n.subject-grid span, .detail-list span, .detail-list small { color: var(--color-muted); font-size: 12px; }\n.trust { border-left: 4px solid var(--color-accent) !important; }\n.report-toggle { padding: 0; border: 0; color: #8b2f24; background: transparent; font-weight: 800; cursor: pointer; }\n.report-section form { margin-top: 22px; padding-top: 22px; display: grid; gap: 14px; border-top: 1px solid var(--color-border); }\n.report-section label span { margin-bottom: 6px; display: block; font-size: 12px; font-weight: 800; }\n.report-section input, .report-section textarea { width: 100%; padding: 12px; border: 1px solid var(--color-border); border-radius: 9px; }\n.report-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\n.submit-report { width: fit-content; min-height: 44px; padding: 10px 18px; border: 0; border-radius: 9px; color: #fff; background: #8b2f24; font-weight: 800; }\n.success { color: #14643f !important; }.error { color: #9f2e22 !important; }\n.profile-state { min-height: 500px; display: grid; place-items: center; align-content: center; text-align: center; }\n.profile-state h1 { color: var(--color-navy); }.profile-state p { color: var(--color-muted); }.profile-state a { padding: 12px 18px; border-radius: 9px; color: #fff; background: var(--color-primary); text-decoration: none; font-weight: 800; }\n\n@media (max-width: 980px) {\n  .profile-hero { grid-template-columns: 170px minmax(0, 1fr); }\n  .contact-card { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, 1fr); align-items: center; }\n  .contact-card .rate, .contact-card .rate-note { grid-column: 1 / -1; }\n  .profile-content { width: 100%; }\n}\n@media (max-width: 650px) {\n  .profile-page { padding-top: 24px; }\n  .profile-shell, .profile-state { width: min(calc(100% - var(--layout-gutter-mobile)), 1180px); }\n  .profile-hero { padding: 18px; grid-template-columns: 88px minmax(0, 1fr); gap: 17px; }\n  .profile-photo { min-height: 112px; border-radius: 12px; font-size: 24px; }\n  .hero-copy h1 { font-size: 26px; }\n  .headline { font-size: 14px; }\n  .contact-card { grid-template-columns: 1fr; }\n  .contact-card .rate, .contact-card .rate-note { grid-column: auto; }\n  .profile-main > section { padding: 20px; }\n  .subject-grid, .report-grid { grid-template-columns: 1fr; }\n}\n@media (max-width: 390px) { .profile-hero { grid-template-columns: 1fr; } .profile-photo { min-height: 230px; } }\n"] }]
    }], () => [{ type: i1.ActivatedRoute }, { type: i2.TutorService }, { type: i0.DestroyRef }, { type: i3.Title }, { type: i3.Meta }, { type: Document, decorators: [{
                type: Inject,
                args: [DOCUMENT]
            }] }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(TutorProfilePageComponent, { className: "TutorProfilePageComponent", filePath: "src/app/pages/tutor-profile-page/tutor-profile-page.component.ts", lineNumber: 19 }); })();
