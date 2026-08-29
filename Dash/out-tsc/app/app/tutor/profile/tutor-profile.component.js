import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { forkJoin, finalize } from 'rxjs';
import { environment } from '../../../environments/environment';
import * as i0 from "@angular/core";
import * as i1 from "../../core/services/tutor-api.service";
import * as i2 from "@angular/router";
import * as i3 from "@angular/forms";
const _c0 = () => ["DRAFT", "NEEDS_CHANGES", "REJECTED"];
const _forTrack0 = ($index, $item) => $item.id;
function TutorProfileComponent_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 1);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.message);
} }
function TutorProfileComponent_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.errorMessage);
} }
function TutorProfileComponent_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 3);
    i0.ɵɵtext(1, "Loading profile\u2026");
    i0.ɵɵelementEnd();
} }
function TutorProfileComponent_Conditional_10_Conditional_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p")(1, "b");
    i0.ɵɵtext(2, "Administrator feedback:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.profile.reviewFeedback, "");
} }
function TutorProfileComponent_Conditional_10_For_59_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 18);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const province_r3 = ctx.$implicit;
    i0.ɵɵproperty("value", province_r3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(province_r3);
} }
function TutorProfileComponent_Conditional_10_For_147_For_5_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label")(1, "input", 59);
    i0.ɵɵlistener("change", function TutorProfileComponent_Conditional_10_For_147_For_5_Template_input_change_1_listener($event) { const level_r5 = i0.ɵɵrestoreView(_r4).$implicit; const subject_r6 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.toggleLevel(subject_r6.id, level_r5, $event.target.checked)); });
    i0.ɵɵelementEnd();
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const level_r5 = ctx.$implicit;
    const subject_r6 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("checked", ctx_r0.isSelected(subject_r6.id, level_r5));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", level_r5, "");
} }
function TutorProfileComponent_Conditional_10_For_147_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "details", 44)(1, "summary");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 58);
    i0.ɵɵrepeaterCreate(4, TutorProfileComponent_Conditional_10_For_147_For_5_Template, 3, 2, "label", null, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const subject_r6 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("open", ctx_r0.selectedSubjects.has(subject_r6.id));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(subject_r6.name);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.levels);
} }
function TutorProfileComponent_Conditional_10_Conditional_155_For_2_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const q_r8 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵtextInterpolate1("\u00B7 ", q_r8.yearCompleted, "");
} }
function TutorProfileComponent_Conditional_10_Conditional_155_For_2_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article")(1, "div")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "span");
    i0.ɵɵtext(5);
    i0.ɵɵtemplate(6, TutorProfileComponent_Conditional_10_Conditional_155_For_2_Conditional_6_Template, 1, 1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "small");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "div")(10, "button", 60);
    i0.ɵɵlistener("click", function TutorProfileComponent_Conditional_10_Conditional_155_For_2_Template_button_click_10_listener() { const q_r8 = i0.ɵɵrestoreView(_r7).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.editQualification(q_r8)); });
    i0.ɵɵtext(11, "Edit");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "button", 61);
    i0.ɵɵlistener("click", function TutorProfileComponent_Conditional_10_Conditional_155_For_2_Template_button_click_12_listener() { const q_r8 = i0.ɵɵrestoreView(_r7).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.deleteQualification(q_r8.id)); });
    i0.ɵɵtext(13, "Remove");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const q_r8 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(q_r8.qualificationName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", q_r8.institutionName, " ");
    i0.ɵɵadvance();
    i0.ɵɵconditional(q_r8.yearCompleted ? 6 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(q_r8.verificationStatus);
} }
function TutorProfileComponent_Conditional_10_Conditional_155_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 47);
    i0.ɵɵrepeaterCreate(1, TutorProfileComponent_Conditional_10_Conditional_155_For_2_Template, 14, 4, "article", null, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.profile.qualifications);
} }
function TutorProfileComponent_Conditional_10_Conditional_176_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 60);
    i0.ɵɵlistener("click", function TutorProfileComponent_Conditional_10_Conditional_176_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.cancelQualificationEdit()); });
    i0.ɵɵtext(1, "Cancel");
    i0.ɵɵelementEnd();
} }
function TutorProfileComponent_Conditional_10_Conditional_182_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 56);
    i0.ɵɵtext(1, "View public profile \u2197");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("href", ctx_r0.publicSiteUrl + "/tutors/" + ctx_r0.profile.slug, i0.ɵɵsanitizeUrl);
} }
function TutorProfileComponent_Conditional_10_Conditional_183_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 62);
    i0.ɵɵlistener("click", function TutorProfileComponent_Conditional_10_Conditional_183_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r10); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.submit()); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r0.saving === "submit");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.saving === "submit" ? "Submitting\u2026" : "Submit for review");
} }
function TutorProfileComponent_Conditional_10_Conditional_184_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "strong");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Your profile is currently ", ctx_r0.profile.verificationStatus.replace("_", " "), ".");
} }
function TutorProfileComponent_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 4)(1, "div")(2, "span");
    i0.ɵɵtext(3, "Status");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "div")(7, "span");
    i0.ɵɵtext(8, "Completion");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "strong");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "div")(12, "span");
    i0.ɵɵtext(13, "Public");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "strong");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(16, TutorProfileComponent_Conditional_10_Conditional_16_Template, 4, 1, "p");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "form", 5);
    i0.ɵɵlistener("ngSubmit", function TutorProfileComponent_Conditional_10_Template_form_ngSubmit_17_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.saveProfile()); });
    i0.ɵɵelementStart(18, "fieldset", 6)(19, "legend");
    i0.ɵɵtext(20, "Profile identity");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "p");
    i0.ɵɵtext(22, "Use a professional name, photo and clear headline. Text is displayed as plain text; HTML is not accepted.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "div", 7)(24, "label")(25, "span");
    i0.ɵɵtext(26, "Display name *");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(27, "input", 8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "label")(29, "span");
    i0.ɵɵtext(30, "Profile image HTTPS URL");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(31, "input", 9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "label", 10)(33, "span");
    i0.ɵɵtext(34, "Headline");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(35, "input", 11);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(36, "label", 10)(37, "span");
    i0.ɵɵtext(38, "About me");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(39, "textarea", 12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(40, "label", 10)(41, "span");
    i0.ɵɵtext(42, "Teaching approach");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(43, "textarea", 13);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(44, "label")(45, "span");
    i0.ɵɵtext(46, "Years of experience");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(47, "input", 14);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(48, "fieldset", 15)(49, "legend");
    i0.ɵɵtext(50, "Location and lesson options");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(51, "div", 7)(52, "label")(53, "span");
    i0.ɵɵtext(54, "Province");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(55, "select", 16)(56, "option", 17);
    i0.ɵɵtext(57, "Choose province");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(58, TutorProfileComponent_Conditional_10_For_59_Template, 2, 2, "option", 18, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(60, "label")(61, "span");
    i0.ɵɵtext(62, "City or town");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(63, "input", 19);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(64, "label")(65, "span");
    i0.ɵɵtext(66, "Area (not a street address)");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(67, "input", 20);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(68, "label")(69, "span");
    i0.ɵɵtext(70, "Travel radius (km)");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(71, "input", 21);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(72, "div", 22)(73, "label");
    i0.ɵɵelement(74, "input", 23);
    i0.ɵɵtext(75, " Online lessons");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(76, "label");
    i0.ɵɵelement(77, "input", 24);
    i0.ɵɵtext(78, " In-person lessons");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(79, "fieldset", 25)(80, "legend");
    i0.ɵɵtext(81, "Pricing");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(82, "p");
    i0.ɵɵtext(83, "No payments are processed by Second Chance.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(84, "div", 7)(85, "label")(86, "span");
    i0.ɵɵtext(87, "Hourly rate (R)");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(88, "input", 26);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(89, "label")(90, "span");
    i0.ɵɵtext(91, "Rate note");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(92, "input", 27);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(93, "fieldset", 28)(94, "legend");
    i0.ɵɵtext(95, "Languages and availability");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(96, "div", 7)(97, "label")(98, "span");
    i0.ɵɵtext(99, "Languages (comma separated)");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(100, "input", 29);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(101, "label")(102, "span");
    i0.ɵɵtext(103, "Availability (one slot per line)");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(104, "textarea", 30);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(105, "fieldset", 31)(106, "legend");
    i0.ɵɵtext(107, "Public contact");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(108, "p");
    i0.ɵɵtext(109, "Only details entered here can appear publicly. Your account email is never exposed automatically.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(110, "div", 7)(111, "label")(112, "span");
    i0.ɵɵtext(113, "WhatsApp");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(114, "input", 32);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(115, "label")(116, "span");
    i0.ɵɵtext(117, "Phone");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(118, "input", 33);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(119, "label")(120, "span");
    i0.ɵɵtext(121, "Public email");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(122, "input", 34);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(123, "label")(124, "span");
    i0.ɵɵtext(125, "Preferred contact");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(126, "select", 35)(127, "option", 17);
    i0.ɵɵtext(128, "No preference");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(129, "option", 36);
    i0.ɵɵtext(130, "WhatsApp");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(131, "option", 37);
    i0.ɵɵtext(132, "Phone");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(133, "option", 38);
    i0.ɵɵtext(134, "Email");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(135, "label", 39);
    i0.ɵɵelement(136, "input", 40);
    i0.ɵɵtext(137, " I consent to the contact details above being shown when my approved profile is published.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(138, "button", 41);
    i0.ɵɵtext(139);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(140, "section", 42)(141, "h2");
    i0.ɵɵtext(142, "Subjects and learner levels");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(143, "p");
    i0.ɵɵtext(144, "Subjects use the central Second Chance list, preventing duplicate spellings.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(145, "div", 43);
    i0.ɵɵrepeaterCreate(146, TutorProfileComponent_Conditional_10_For_147_Template, 6, 2, "details", 44, _forTrack0);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(148, "button", 45);
    i0.ɵɵlistener("click", function TutorProfileComponent_Conditional_10_Template_button_click_148_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.saveSubjects()); });
    i0.ɵɵtext(149);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(150, "section", 46)(151, "h2");
    i0.ɵɵtext(152, "Qualifications");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(153, "p");
    i0.ɵɵtext(154, "Qualifications are not described as verified until an administrator has actually verified them.");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(155, TutorProfileComponent_Conditional_10_Conditional_155_Template, 3, 0, "div", 47);
    i0.ɵɵelementStart(156, "form", 48);
    i0.ɵɵlistener("ngSubmit", function TutorProfileComponent_Conditional_10_Template_form_ngSubmit_156_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.saveQualification()); });
    i0.ɵɵelementStart(157, "div", 7)(158, "label")(159, "span");
    i0.ɵɵtext(160, "Qualification name *");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(161, "input", 49);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(162, "label")(163, "span");
    i0.ɵɵtext(164, "Institution *");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(165, "input", 50);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(166, "label")(167, "span");
    i0.ɵɵtext(168, "Year completed");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(169, "input", 51);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(170, "label", 39);
    i0.ɵɵelement(171, "input", 52);
    i0.ɵɵtext(172, " Show this qualification publicly after profile approval");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(173, "div", 53)(174, "button", 41);
    i0.ɵɵtext(175);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(176, TutorProfileComponent_Conditional_10_Conditional_176_Template, 2, 0, "button", 54);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(177, "section", 55)(178, "h2");
    i0.ɵɵtext(179, "Profile review");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(180, "p");
    i0.ɵɵtext(181, "Submitting does not publish the profile. An administrator must review, approve, and publish it.");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(182, TutorProfileComponent_Conditional_10_Conditional_182_Template, 2, 1, "a", 56)(183, TutorProfileComponent_Conditional_10_Conditional_183_Template, 2, 2, "button", 57)(184, TutorProfileComponent_Conditional_10_Conditional_184_Template, 2, 1, "strong");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r0.profile.verificationStatus.replace("_", " "));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1("", ctx_r0.profile.completionPercentage, "%");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r0.profile.isPublished ? "Published" : "Not published");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.profile.reviewFeedback ? 16 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r0.profileForm);
    i0.ɵɵadvance(41);
    i0.ɵɵrepeater(ctx_r0.provinces);
    i0.ɵɵadvance(80);
    i0.ɵɵproperty("disabled", ctx_r0.saving === "profile");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.saving === "profile" ? "Saving\u2026" : "Save profile details");
    i0.ɵɵadvance(7);
    i0.ɵɵrepeater(ctx_r0.subjects);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.saving === "subjects");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.saving === "subjects" ? "Saving\u2026" : "Save subjects");
    i0.ɵɵadvance(6);
    i0.ɵɵconditional(ctx_r0.profile.qualifications.length ? 155 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r0.qualificationForm);
    i0.ɵɵadvance(18);
    i0.ɵɵproperty("disabled", ctx_r0.saving === "qualification");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.editingQualificationId ? "Update qualification" : "Add qualification");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.editingQualificationId ? 176 : -1);
    i0.ɵɵadvance(6);
    i0.ɵɵconditional(ctx_r0.profile.verificationStatus === "APPROVED" && ctx_r0.profile.isPublished ? 182 : i0.ɵɵpureFunction0(15, _c0).includes(ctx_r0.profile.verificationStatus) ? 183 : 184);
} }
export class TutorProfileComponent {
    constructor(api, route) {
        this.api = api;
        this.route = route;
        this.fb = inject(FormBuilder);
        this.profile = null;
        this.subjects = [];
        this.selectedSubjects = new Map();
        this.loading = true;
        this.saving = '';
        this.message = '';
        this.errorMessage = '';
        this.editingQualificationId = null;
        this.levels = ['Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12', 'Matric Rewrite', 'Matric Upgrade', 'Adult Education'];
        this.provinces = ['Eastern Cape', 'Free State', 'Gauteng', 'KwaZulu-Natal', 'Limpopo', 'Mpumalanga', 'North West', 'Northern Cape', 'Western Cape'];
        this.publicSiteUrl = environment.publicSiteUrl;
        this.profileForm = this.fb.nonNullable.group({
            displayName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(120)]],
            headline: ['', Validators.maxLength(180)], profileDescription: ['', Validators.maxLength(4000)],
            teachingApproach: ['', Validators.maxLength(4000)], profileImagePath: ['', Validators.maxLength(500)],
            yearsExperience: [null], province: [''], city: [''], area: [''],
            offersOnline: [false], offersInPerson: [false], travelRadiusKm: [null],
            hourlyRate: [null], rateNote: ['', Validators.maxLength(255)],
            languagesText: [''], availabilityText: [''], publicWhatsapp: [''], publicPhone: [''],
            publicEmail: ['', Validators.email], contactPreference: [''], contactConsent: [false]
        });
        this.qualificationForm = this.fb.nonNullable.group({
            qualificationName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(180)]],
            institutionName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(180)]],
            yearCompleted: [null], isPublic: [true]
        });
    }
    ngOnInit() {
        forkJoin({ profile: this.api.getProfile(), subjects: this.api.subjects() }).subscribe({
            next: ({ profile, subjects }) => { this.subjects = subjects; this.applyProfile(profile); this.loading = false; },
            error: () => { this.errorMessage = 'Your tutor profile could not be loaded.'; this.loading = false; }
        });
    }
    saveProfile() {
        if (this.profileForm.invalid) {
            this.profileForm.markAllAsTouched();
            return;
        }
        this.start('profile');
        const raw = this.profileForm.getRawValue();
        this.api.updateProfile({
            ...raw,
            languages: raw.languagesText.split(',').map(value => value.trim()).filter(Boolean),
            availability: raw.availabilityText.split('\n').map(value => value.trim()).filter(Boolean),
            languagesText: undefined, availabilityText: undefined
        }).pipe(finalize(() => this.saving = '')).subscribe({
            next: profile => { this.applyProfile(profile); this.message = 'Profile details saved. Changes require review before they can be public.'; },
            error: error => this.errorMessage = this.apiError(error, 'Profile details could not be saved.')
        });
    }
    isSelected(subjectId, level) { return this.selectedSubjects.get(subjectId)?.has(level) ?? false; }
    toggleLevel(subjectId, level, checked) {
        const levels = this.selectedSubjects.get(subjectId) ?? new Set();
        checked ? levels.add(level) : levels.delete(level);
        levels.size ? this.selectedSubjects.set(subjectId, levels) : this.selectedSubjects.delete(subjectId);
    }
    saveSubjects() {
        const selections = [...this.selectedSubjects.entries()].map(([subjectId, levels]) => ({ subjectId, levels: [...levels] }));
        this.start('subjects');
        this.api.updateSubjects(selections).pipe(finalize(() => this.saving = '')).subscribe({
            next: profile => { this.applyProfile(profile); this.message = 'Subjects and learner levels saved.'; },
            error: error => this.errorMessage = this.apiError(error, 'Subjects could not be saved.')
        });
    }
    editQualification(qualification) {
        this.editingQualificationId = qualification.id;
        this.qualificationForm.setValue({ qualificationName: qualification.qualificationName, institutionName: qualification.institutionName, yearCompleted: qualification.yearCompleted, isPublic: qualification.isPublic });
    }
    cancelQualificationEdit() { this.editingQualificationId = null; this.qualificationForm.reset({ qualificationName: '', institutionName: '', yearCompleted: null, isPublic: true }); }
    saveQualification() {
        if (this.qualificationForm.invalid) {
            this.qualificationForm.markAllAsTouched();
            return;
        }
        this.start('qualification');
        const request = this.editingQualificationId
            ? this.api.updateQualification(this.editingQualificationId, this.qualificationForm.getRawValue())
            : this.api.addQualification(this.qualificationForm.getRawValue());
        request.pipe(finalize(() => this.saving = '')).subscribe({
            next: profile => { this.applyProfile(profile); this.cancelQualificationEdit(); this.message = 'Qualification saved. It remains unverified until reviewed by an administrator.'; },
            error: error => this.errorMessage = this.apiError(error, 'The qualification could not be saved.')
        });
    }
    deleteQualification(id) {
        this.start('qualification');
        this.api.deleteQualification(id).pipe(finalize(() => this.saving = '')).subscribe({
            next: profile => { this.applyProfile(profile); this.message = 'Qualification removed.'; },
            error: error => this.errorMessage = this.apiError(error, 'The qualification could not be removed.')
        });
    }
    submit() {
        this.start('submit');
        this.api.submit().pipe(finalize(() => this.saving = '')).subscribe({
            next: profile => { this.applyProfile(profile); this.message = 'Profile submitted for administrator review.'; },
            error: error => this.errorMessage = this.apiError(error, 'The profile is not ready to submit.')
        });
    }
    applyProfile(profile) {
        this.profile = profile;
        this.profileForm.patchValue({
            displayName: profile.displayName, headline: profile.headline ?? '', profileDescription: profile.profileDescription ?? '',
            teachingApproach: profile.teachingApproach ?? '', profileImagePath: profile.profileImagePath ?? '',
            yearsExperience: profile.yearsExperience, province: profile.province ?? '', city: profile.city ?? '', area: profile.area ?? '',
            offersOnline: profile.offersOnline, offersInPerson: profile.offersInPerson, travelRadiusKm: profile.travelRadiusKm,
            hourlyRate: profile.hourlyRate, rateNote: profile.rateNote ?? '', languagesText: profile.languages.join(', '),
            availabilityText: profile.availability.join('\n'), publicWhatsapp: profile.publicWhatsapp ?? '', publicPhone: profile.publicPhone ?? '',
            publicEmail: profile.publicEmail ?? '', contactPreference: profile.contactPreference ?? '', contactConsent: profile.contactConsent
        }, { emitEvent: false });
        this.selectedSubjects = new Map(profile.subjects.map(subject => [subject.id, new Set(subject.levels)]));
    }
    start(section) { this.saving = section; this.message = ''; this.errorMessage = ''; }
    apiError(error, fallback) {
        const details = error?.error?.error?.details;
        return details ? Object.values(details).flat().join(' ') : error?.error?.error?.message ?? fallback;
    }
    static { this.ɵfac = function TutorProfileComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || TutorProfileComponent)(i0.ɵɵdirectiveInject(i1.TutorApiService), i0.ɵɵdirectiveInject(i2.ActivatedRoute)); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: TutorProfileComponent, selectors: [["app-tutor-profile"]], decls: 11, vars: 3, consts: [[1, "page-title"], ["role", "status", 1, "notice", "success"], ["role", "alert", 1, "notice", "error"], [1, "loading"], [1, "status-bar"], [1, "editor", 3, "ngSubmit", "formGroup"], ["id", "profile"], [1, "grid"], ["formControlName", "displayName"], ["formControlName", "profileImagePath", "placeholder", "https://..."], [1, "wide"], ["formControlName", "headline", "placeholder", "How you help learners"], ["rows", "6", "formControlName", "profileDescription"], ["rows", "6", "formControlName", "teachingApproach"], ["type", "number", "min", "0", "max", "80", "formControlName", "yearsExperience"], ["id", "location"], ["formControlName", "province"], ["value", ""], [3, "value"], ["formControlName", "city"], ["formControlName", "area"], ["type", "number", "min", "0", "formControlName", "travelRadiusKm"], [1, "checks"], ["type", "checkbox", "formControlName", "offersOnline"], ["type", "checkbox", "formControlName", "offersInPerson"], ["id", "pricing"], ["type", "number", "min", "0", "step", "10", "formControlName", "hourlyRate"], ["formControlName", "rateNote", "placeholder", "e.g. Group lessons available"], ["id", "availability"], ["formControlName", "languagesText", "placeholder", "English, Sepedi"], ["rows", "4", "formControlName", "availabilityText", "placeholder", "Weekdays after 16:00"], ["id", "contact"], ["formControlName", "publicWhatsapp", "placeholder", "082 123 4567"], ["formControlName", "publicPhone"], ["type", "email", "formControlName", "publicEmail"], ["formControlName", "contactPreference"], ["value", "WHATSAPP"], ["value", "PHONE"], ["value", "EMAIL"], [1, "consent"], ["type", "checkbox", "formControlName", "contactConsent"], ["type", "submit", 1, "primary", 3, "disabled"], ["id", "subjects", 1, "panel"], [1, "subject-list"], [3, "open"], ["type", "button", 1, "primary", 3, "click", "disabled"], ["id", "qualifications", 1, "panel"], [1, "qualification-list"], [1, "qualification-form", 3, "ngSubmit", "formGroup"], ["formControlName", "qualificationName"], ["formControlName", "institutionName"], ["type", "number", "min", "1950", "formControlName", "yearCompleted"], ["type", "checkbox", "formControlName", "isPublic"], [1, "inline-actions"], ["type", "button"], ["id", "status", 1, "panel", "submit-panel"], ["target", "_blank", "rel", "noopener", 3, "href"], ["type", "button", 1, "submit", 3, "disabled"], [1, "level-grid"], ["type", "checkbox", 3, "change", "checked"], ["type", "button", 3, "click"], ["type", "button", 1, "danger", 3, "click"], ["type", "button", 1, "submit", 3, "click", "disabled"]], template: function TutorProfileComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "span");
            i0.ɵɵtext(2, "Tutor workspace");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "h1");
            i0.ɵɵtext(4, "My tutor profile");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p");
            i0.ɵɵtext(6, "Complete each section, save your changes, then submit the profile for administrator review.");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(7, TutorProfileComponent_Conditional_7_Template, 2, 1, "p", 1)(8, TutorProfileComponent_Conditional_8_Template, 2, 1, "p", 2)(9, TutorProfileComponent_Conditional_9_Template, 2, 0, "div", 3)(10, TutorProfileComponent_Conditional_10_Template, 185, 16);
        } if (rf & 2) {
            i0.ɵɵadvance(7);
            i0.ɵɵconditional(ctx.message ? 7 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.errorMessage ? 8 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.loading ? 9 : ctx.profile ? 10 : -1);
        } }, dependencies: [ReactiveFormsModule, i3.ɵNgNoValidate, i3.NgSelectOption, i3.ɵNgSelectMultipleOption, i3.DefaultValueAccessor, i3.NumberValueAccessor, i3.CheckboxControlValueAccessor, i3.SelectControlValueAccessor, i3.NgControlStatus, i3.NgControlStatusGroup, i3.MinValidator, i3.MaxValidator, i3.FormGroupDirective, i3.FormControlName], styles: [".page-title[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#c45b13;font-size:11px;font-weight:900;letter-spacing:1.3px;text-transform:uppercase}.page-title[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:6px 0;color:#102b46;font-size:clamp(30px,4vw,44px)}.page-title[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .panel[_ngcontent-%COMP%] > p[_ngcontent-%COMP%], fieldset[_ngcontent-%COMP%] > p[_ngcontent-%COMP%]{color:#657285;line-height:1.65}.notice[_ngcontent-%COMP%]{padding:13px 16px;border-radius:9px}.success[_ngcontent-%COMP%]{color:#155b39;background:#e9f7ef}.error[_ngcontent-%COMP%]{color:#902e25;background:#fbecea}.loading[_ngcontent-%COMP%]{padding:50px;text-align:center}.status-bar[_ngcontent-%COMP%]{margin:25px 0;padding:20px;display:grid;grid-template-columns:repeat(3,1fr);gap:15px;border-radius:13px;color:#fff;background:#102b46}.status-bar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .status-bar[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block}.status-bar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#aebfcd;font-size:11px}.status-bar[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{margin-top:5px}.status-bar[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{grid-column:1/-1;margin:0;padding-top:14px;border-top:1px solid #31506b}.editor[_ngcontent-%COMP%], .panel[_ngcontent-%COMP%]{margin-top:18px;padding:24px;border:1px solid #d7e1e8;border-radius:14px;background:#fff;box-shadow:0 10px 28px rgba(16,43,70,.05)}fieldset[_ngcontent-%COMP%]{margin:0 0 25px;padding:0 0 25px;border:0;border-bottom:1px solid #e0e7ec}legend[_ngcontent-%COMP%], .panel[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{padding:0;color:#102b46;font-size:20px;font-weight:800}.grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.wide[_ngcontent-%COMP%]{grid-column:1/-1}label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{margin-bottom:6px;display:block;color:#344659;font-size:11px;font-weight:800}input[_ngcontent-%COMP%], select[_ngcontent-%COMP%], textarea[_ngcontent-%COMP%]{width:100%;min-height:46px;padding:10px 12px;border:1px solid #ccd8e1;border-radius:8px;color:#1c2d3e;background:#fff}textarea[_ngcontent-%COMP%]{resize:vertical}.checks[_ngcontent-%COMP%], .level-grid[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.checks[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .level-grid[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .consent[_ngcontent-%COMP%]{display:flex;align-items:center;gap:7px;font-size:12px}.checks[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .level-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .consent[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{width:auto;min-height:auto}.primary[_ngcontent-%COMP%], .submit[_ngcontent-%COMP%]{min-height:44px;padding:10px 17px;border:0;border-radius:8px;color:#fff;background:#0b5f93;font-weight:800}.subject-list[_ngcontent-%COMP%]{margin:18px 0;display:grid;gap:8px}details[_ngcontent-%COMP%]{padding:13px;border-radius:9px;background:#f2f6f8}summary[_ngcontent-%COMP%]{color:#102b46;font-weight:800;cursor:pointer}.level-grid[_ngcontent-%COMP%]{padding-top:11px}.qualification-list[_ngcontent-%COMP%]{display:grid;gap:9px;margin:18px 0}.qualification-list[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{padding:14px;display:flex;justify-content:space-between;gap:15px;border-radius:9px;background:#f2f6f8}.qualification-list[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .qualification-list[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .qualification-list[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{display:block}.qualification-list[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .qualification-list[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{margin-top:4px;color:#657285;font-size:12px}.qualification-list[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .inline-actions[_ngcontent-%COMP%] > button[_ngcontent-%COMP%]:not(.primary){padding:7px 10px;border:1px solid #b9c8d4;border-radius:7px;background:#fff}.qualification-list[_ngcontent-%COMP%]   .danger[_ngcontent-%COMP%]{color:#922f25}.qualification-form[_ngcontent-%COMP%]{padding-top:20px;border-top:1px solid #dce5eb}.inline-actions[_ngcontent-%COMP%]{margin-top:14px;display:flex;gap:8px}.submit-panel[_ngcontent-%COMP%]{border-left:4px solid #e77f2d}.submit-panel[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:#0b5f93;font-weight:800}.submit[_ngcontent-%COMP%]{background:#c65d13}@media(max-width:650px){.status-bar[_ngcontent-%COMP%], .grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.wide[_ngcontent-%COMP%]{grid-column:auto}.editor[_ngcontent-%COMP%], .panel[_ngcontent-%COMP%]{padding:17px}.qualification-list[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{flex-direction:column}.qualification-list[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:last-child{display:flex;gap:7px}}"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(TutorProfileComponent, [{
        type: Component,
        args: [{ selector: 'app-tutor-profile', standalone: true, imports: [ReactiveFormsModule], template: "<section class=\"page-title\"><span>Tutor workspace</span><h1>My tutor profile</h1><p>Complete each section, save your changes, then submit the profile for administrator review.</p></section>\n@if (message) { <p class=\"notice success\" role=\"status\">{{ message }}</p> }\n@if (errorMessage) { <p class=\"notice error\" role=\"alert\">{{ errorMessage }}</p> }\n@if (loading) { <div class=\"loading\">Loading profile\u2026</div> }\n@else if (profile) {\n  <section class=\"status-bar\"><div><span>Status</span><strong>{{ profile.verificationStatus.replace('_',' ') }}</strong></div><div><span>Completion</span><strong>{{ profile.completionPercentage }}%</strong></div><div><span>Public</span><strong>{{ profile.isPublished ? 'Published' : 'Not published' }}</strong></div>@if(profile.reviewFeedback){<p><b>Administrator feedback:</b> {{ profile.reviewFeedback }}</p>}</section>\n\n  <form class=\"editor\" [formGroup]=\"profileForm\" (ngSubmit)=\"saveProfile()\">\n    <fieldset id=\"profile\"><legend>Profile identity</legend><p>Use a professional name, photo and clear headline. Text is displayed as plain text; HTML is not accepted.</p><div class=\"grid\">\n      <label><span>Display name *</span><input formControlName=\"displayName\"></label><label><span>Profile image HTTPS URL</span><input formControlName=\"profileImagePath\" placeholder=\"https://...\"></label><label class=\"wide\"><span>Headline</span><input formControlName=\"headline\" placeholder=\"How you help learners\"></label><label class=\"wide\"><span>About me</span><textarea rows=\"6\" formControlName=\"profileDescription\"></textarea></label><label class=\"wide\"><span>Teaching approach</span><textarea rows=\"6\" formControlName=\"teachingApproach\"></textarea></label><label><span>Years of experience</span><input type=\"number\" min=\"0\" max=\"80\" formControlName=\"yearsExperience\"></label>\n    </div></fieldset>\n    <fieldset id=\"location\"><legend>Location and lesson options</legend><div class=\"grid\"><label><span>Province</span><select formControlName=\"province\"><option value=\"\">Choose province</option>@for(province of provinces;track province){<option [value]=\"province\">{{province}}</option>}</select></label><label><span>City or town</span><input formControlName=\"city\"></label><label><span>Area (not a street address)</span><input formControlName=\"area\"></label><label><span>Travel radius (km)</span><input type=\"number\" min=\"0\" formControlName=\"travelRadiusKm\"></label></div><div class=\"checks\"><label><input type=\"checkbox\" formControlName=\"offersOnline\"> Online lessons</label><label><input type=\"checkbox\" formControlName=\"offersInPerson\"> In-person lessons</label></div></fieldset>\n    <fieldset id=\"pricing\"><legend>Pricing</legend><p>No payments are processed by Second Chance.</p><div class=\"grid\"><label><span>Hourly rate (R)</span><input type=\"number\" min=\"0\" step=\"10\" formControlName=\"hourlyRate\"></label><label><span>Rate note</span><input formControlName=\"rateNote\" placeholder=\"e.g. Group lessons available\"></label></div></fieldset>\n    <fieldset id=\"availability\"><legend>Languages and availability</legend><div class=\"grid\"><label><span>Languages (comma separated)</span><input formControlName=\"languagesText\" placeholder=\"English, Sepedi\"></label><label><span>Availability (one slot per line)</span><textarea rows=\"4\" formControlName=\"availabilityText\" placeholder=\"Weekdays after 16:00\"></textarea></label></div></fieldset>\n    <fieldset id=\"contact\"><legend>Public contact</legend><p>Only details entered here can appear publicly. Your account email is never exposed automatically.</p><div class=\"grid\"><label><span>WhatsApp</span><input formControlName=\"publicWhatsapp\" placeholder=\"082 123 4567\"></label><label><span>Phone</span><input formControlName=\"publicPhone\"></label><label><span>Public email</span><input type=\"email\" formControlName=\"publicEmail\"></label><label><span>Preferred contact</span><select formControlName=\"contactPreference\"><option value=\"\">No preference</option><option value=\"WHATSAPP\">WhatsApp</option><option value=\"PHONE\">Phone</option><option value=\"EMAIL\">Email</option></select></label></div><label class=\"consent\"><input type=\"checkbox\" formControlName=\"contactConsent\"> I consent to the contact details above being shown when my approved profile is published.</label></fieldset>\n    <button class=\"primary\" type=\"submit\" [disabled]=\"saving === 'profile'\">{{saving === 'profile' ? 'Saving\u2026' : 'Save profile details'}}</button>\n  </form>\n\n  <section class=\"panel\" id=\"subjects\"><h2>Subjects and learner levels</h2><p>Subjects use the central Second Chance list, preventing duplicate spellings.</p><div class=\"subject-list\">@for(subject of subjects;track subject.id){<details [open]=\"selectedSubjects.has(subject.id)\"><summary>{{subject.name}}</summary><div class=\"level-grid\">@for(level of levels;track level){<label><input type=\"checkbox\" [checked]=\"isSelected(subject.id,level)\" (change)=\"toggleLevel(subject.id,level,$any($event.target).checked)\"> {{level}}</label>}</div></details>}</div><button class=\"primary\" type=\"button\" (click)=\"saveSubjects()\" [disabled]=\"saving === 'subjects'\">{{saving === 'subjects'?'Saving\u2026':'Save subjects'}}</button></section>\n\n  <section class=\"panel\" id=\"qualifications\"><h2>Qualifications</h2><p>Qualifications are not described as verified until an administrator has actually verified them.</p>@if(profile.qualifications.length){<div class=\"qualification-list\">@for(q of profile.qualifications;track q.id){<article><div><strong>{{q.qualificationName}}</strong><span>{{q.institutionName}} @if(q.yearCompleted){\u00B7 {{q.yearCompleted}}}</span><small>{{q.verificationStatus}}</small></div><div><button type=\"button\" (click)=\"editQualification(q)\">Edit</button><button class=\"danger\" type=\"button\" (click)=\"deleteQualification(q.id)\">Remove</button></div></article>}</div>}<form class=\"qualification-form\" [formGroup]=\"qualificationForm\" (ngSubmit)=\"saveQualification()\"><div class=\"grid\"><label><span>Qualification name *</span><input formControlName=\"qualificationName\"></label><label><span>Institution *</span><input formControlName=\"institutionName\"></label><label><span>Year completed</span><input type=\"number\" min=\"1950\" formControlName=\"yearCompleted\"></label><label class=\"consent\"><input type=\"checkbox\" formControlName=\"isPublic\"> Show this qualification publicly after profile approval</label></div><div class=\"inline-actions\"><button class=\"primary\" type=\"submit\" [disabled]=\"saving === 'qualification'\">{{editingQualificationId ? 'Update qualification' : 'Add qualification'}}</button>@if(editingQualificationId){<button type=\"button\" (click)=\"cancelQualificationEdit()\">Cancel</button>}</div></form></section>\n\n  <section class=\"panel submit-panel\" id=\"status\"><h2>Profile review</h2><p>Submitting does not publish the profile. An administrator must review, approve, and publish it.</p>@if(profile.verificationStatus === 'APPROVED' && profile.isPublished){<a [href]=\"publicSiteUrl + '/tutors/' + profile.slug\" target=\"_blank\" rel=\"noopener\">View public profile \u2197</a>}@else if(['DRAFT','NEEDS_CHANGES','REJECTED'].includes(profile.verificationStatus)){<button class=\"submit\" type=\"button\" (click)=\"submit()\" [disabled]=\"saving === 'submit'\">{{saving === 'submit'?'Submitting\u2026':'Submit for review'}}</button>}@else{<strong>Your profile is currently {{profile.verificationStatus.replace('_',' ')}}.</strong>}</section>\n}\n", styles: [".page-title span{color:#c45b13;font-size:11px;font-weight:900;letter-spacing:1.3px;text-transform:uppercase}.page-title h1{margin:6px 0;color:#102b46;font-size:clamp(30px,4vw,44px)}.page-title p,.panel>p,fieldset>p{color:#657285;line-height:1.65}.notice{padding:13px 16px;border-radius:9px}.success{color:#155b39;background:#e9f7ef}.error{color:#902e25;background:#fbecea}.loading{padding:50px;text-align:center}.status-bar{margin:25px 0;padding:20px;display:grid;grid-template-columns:repeat(3,1fr);gap:15px;border-radius:13px;color:#fff;background:#102b46}.status-bar span,.status-bar strong{display:block}.status-bar span{color:#aebfcd;font-size:11px}.status-bar strong{margin-top:5px}.status-bar p{grid-column:1/-1;margin:0;padding-top:14px;border-top:1px solid #31506b}.editor,.panel{margin-top:18px;padding:24px;border:1px solid #d7e1e8;border-radius:14px;background:#fff;box-shadow:0 10px 28px rgba(16,43,70,.05)}fieldset{margin:0 0 25px;padding:0 0 25px;border:0;border-bottom:1px solid #e0e7ec}legend,.panel h2{padding:0;color:#102b46;font-size:20px;font-weight:800}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.wide{grid-column:1/-1}label span{margin-bottom:6px;display:block;color:#344659;font-size:11px;font-weight:800}input,select,textarea{width:100%;min-height:46px;padding:10px 12px;border:1px solid #ccd8e1;border-radius:8px;color:#1c2d3e;background:#fff}textarea{resize:vertical}.checks,.level-grid{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.checks label,.level-grid label,.consent{display:flex;align-items:center;gap:7px;font-size:12px}.checks input,.level-grid input,.consent input{width:auto;min-height:auto}.primary,.submit{min-height:44px;padding:10px 17px;border:0;border-radius:8px;color:#fff;background:#0b5f93;font-weight:800}.subject-list{margin:18px 0;display:grid;gap:8px}details{padding:13px;border-radius:9px;background:#f2f6f8}summary{color:#102b46;font-weight:800;cursor:pointer}.level-grid{padding-top:11px}.qualification-list{display:grid;gap:9px;margin:18px 0}.qualification-list article{padding:14px;display:flex;justify-content:space-between;gap:15px;border-radius:9px;background:#f2f6f8}.qualification-list strong,.qualification-list span,.qualification-list small{display:block}.qualification-list span,.qualification-list small{margin-top:4px;color:#657285;font-size:12px}.qualification-list button,.inline-actions>button:not(.primary){padding:7px 10px;border:1px solid #b9c8d4;border-radius:7px;background:#fff}.qualification-list .danger{color:#922f25}.qualification-form{padding-top:20px;border-top:1px solid #dce5eb}.inline-actions{margin-top:14px;display:flex;gap:8px}.submit-panel{border-left:4px solid #e77f2d}.submit-panel a{color:#0b5f93;font-weight:800}.submit{background:#c65d13}@media(max-width:650px){.status-bar,.grid{grid-template-columns:1fr}.wide{grid-column:auto}.editor,.panel{padding:17px}.qualification-list article{flex-direction:column}.qualification-list article>div:last-child{display:flex;gap:7px}}\n"] }]
    }], () => [{ type: i1.TutorApiService }, { type: i2.ActivatedRoute }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(TutorProfileComponent, { className: "TutorProfileComponent", filePath: "src/app/tutor/profile/tutor-profile.component.ts", lineNumber: 10 }); })();
//# sourceMappingURL=tutor-profile.component.js.map