import { Component, Input } from '@angular/core';
import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import * as i0 from "@angular/core";
const _c0 = a0 => ["/tutors", a0];
const _forTrack0 = ($index, $item) => $item.id;
function TutorCardComponent_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "img", 15);
    i0.ɵɵlistener("error", function TutorCardComponent_Conditional_2_Template_img_error_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.imageFailed = true); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngSrc", ctx_r1.tutor.profileImageUrl)("alt", ctx_r1.tutor.displayName);
} }
function TutorCardComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.initials);
} }
function TutorCardComponent_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 4)(1, "span", 16);
    i0.ɵɵtext(2, "\u2713");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3, " Profile reviewed");
    i0.ɵɵelementEnd();
} }
function TutorCardComponent_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 7);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.tutor.headline);
} }
function TutorCardComponent_For_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const subject_r3 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(subject_r3.name);
} }
function TutorCardComponent_Conditional_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("+", ctx_r1.tutor.subjects.length - 3, "");
} }
function TutorCardComponent_Conditional_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.tutor.levels.slice(0, 3).join(" \u00B7 "));
} }
function TutorCardComponent_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", ctx_r1.tutor.yearsExperience, " ", ctx_r1.tutor.yearsExperience === 1 ? "year" : "years", " experience");
} }
function TutorCardComponent_Conditional_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "strong");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4, "/hour");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind4(2, 1, ctx_r1.tutor.hourlyRate, "ZAR", "symbol-narrow", "1.0-2"));
} }
function TutorCardComponent_Conditional_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "Ask about lesson rates");
    i0.ɵɵelementEnd();
} }
function TutorCardComponent_Conditional_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 13);
    i0.ɵɵtext(1, "WhatsApp");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("href", ctx_r1.tutor.contact.whatsappUrl, i0.ɵɵsanitizeUrl);
} }
export class TutorCardComponent {
    tutor;
    imageFailed = false;
    get initials() {
        return this.tutor.displayName.split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
    }
    get location() {
        return [this.tutor.area, this.tutor.city, this.tutor.province].filter(Boolean).join(', ');
    }
    get lessonMode() {
        if (this.tutor.offersOnline && this.tutor.offersInPerson)
            return 'Online & in person';
        if (this.tutor.offersOnline)
            return 'Online';
        return 'In person';
    }
    static ɵfac = function TutorCardComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || TutorCardComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: TutorCardComponent, selectors: [["app-tutor-card"]], inputs: { tutor: "tutor" }, decls: 27, vars: 17, consts: [[1, "tutor-card"], ["aria-hidden", "true", 1, "portrait"], ["width", "220", "height", "260", 3, "ngSrc", "alt"], [1, "card-body"], [1, "verified"], [3, "routerLink"], [1, "location"], [1, "headline"], ["aria-label", "Subjects and levels", 1, "chips"], [1, "facts"], [1, "card-footer"], [1, "price"], [1, "actions"], ["target", "_blank", "rel", "noopener noreferrer", 1, "whatsapp", 3, "href"], [1, "profile-link", 3, "routerLink"], ["width", "220", "height", "260", 3, "error", "ngSrc", "alt"], ["aria-hidden", "true"]], template: function TutorCardComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "article", 0)(1, "div", 1);
            i0.ɵɵtemplate(2, TutorCardComponent_Conditional_2_Template, 1, 2, "img", 2)(3, TutorCardComponent_Conditional_3_Template, 2, 1, "span");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "div", 3);
            i0.ɵɵtemplate(5, TutorCardComponent_Conditional_5_Template, 4, 0, "span", 4);
            i0.ɵɵelementStart(6, "h2")(7, "a", 5);
            i0.ɵɵtext(8);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(9, "p", 6);
            i0.ɵɵtext(10);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(11, TutorCardComponent_Conditional_11_Template, 2, 1, "p", 7);
            i0.ɵɵelementStart(12, "div", 8);
            i0.ɵɵrepeaterCreate(13, TutorCardComponent_For_14_Template, 2, 1, "span", null, _forTrack0);
            i0.ɵɵtemplate(15, TutorCardComponent_Conditional_15_Template, 2, 1, "span");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "div", 9);
            i0.ɵɵtemplate(17, TutorCardComponent_Conditional_17_Template, 2, 1, "span")(18, TutorCardComponent_Conditional_18_Template, 2, 2, "span");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "div", 10)(20, "div", 11);
            i0.ɵɵtemplate(21, TutorCardComponent_Conditional_21_Template, 5, 6)(22, TutorCardComponent_Conditional_22_Template, 2, 0, "span");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "div", 12);
            i0.ɵɵtemplate(24, TutorCardComponent_Conditional_24_Template, 2, 1, "a", 13);
            i0.ɵɵelementStart(25, "a", 14);
            i0.ɵɵtext(26, "View profile");
            i0.ɵɵelementEnd()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.tutor.profileImageUrl && !ctx.imageFailed ? 2 : 3);
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.tutor.verifiedProfile ? 5 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(13, _c0, ctx.tutor.slug));
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.tutor.displayName);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate2("", ctx.location || "South Africa", " \u00B7 ", ctx.lessonMode, "");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.tutor.headline ? 11 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(ctx.tutor.subjects.slice(0, 3));
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.tutor.subjects.length > 3 ? 15 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.tutor.levels.length ? 17 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.tutor.yearsExperience !== null ? 18 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.tutor.hourlyRate !== null ? 21 : 22);
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.tutor.contact.whatsappUrl ? 24 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(15, _c0, ctx.tutor.slug));
        } }, dependencies: [CurrencyPipe, NgOptimizedImage, RouterLink], styles: [".tutor-card[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 180px minmax(0, 1fr);\n  overflow: hidden;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-card);\n  background: #fff;\n  box-shadow: var(--shadow-card);\n}\n\n.portrait[_ngcontent-%COMP%] { min-height: 248px; display: grid; place-items: center; background: #dceaf3; color: var(--color-primary); font-size: 40px; font-weight: 800; }\n.portrait[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] { width: 100%; height: 100%; object-fit: cover; }\n.card-body[_ngcontent-%COMP%] { min-width: 0; padding: 24px; }\n.verified[_ngcontent-%COMP%] { display: inline-flex; gap: 6px; align-items: center; color: #14643f; font-size: 12px; font-weight: 800; }\nh2[_ngcontent-%COMP%] { margin: 8px 0 4px; color: var(--color-navy); font-size: 23px; }\nh2[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] { color: inherit; text-decoration: none; }\nh2[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover { color: var(--color-primary); }\n.location[_ngcontent-%COMP%], .headline[_ngcontent-%COMP%] { margin: 0; }\n.location[_ngcontent-%COMP%] { color: var(--color-muted); font-size: 13px; }\n.headline[_ngcontent-%COMP%] { margin-top: 14px; line-height: 1.55; }\n.chips[_ngcontent-%COMP%] { margin-top: 16px; display: flex; flex-wrap: wrap; gap: 7px; }\n.chips[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { padding: 6px 9px; border-radius: 999px; color: var(--color-primary-dark); background: var(--color-primary-soft); font-size: 11px; font-weight: 700; }\n.facts[_ngcontent-%COMP%] { margin-top: 14px; display: grid; gap: 4px; color: var(--color-muted); font-size: 12px; }\n.card-footer[_ngcontent-%COMP%] { margin-top: 20px; padding-top: 17px; display: flex; align-items: end; justify-content: space-between; gap: 18px; border-top: 1px solid var(--color-border); }\n.price[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { color: var(--color-navy); font-size: 21px; }\n.price[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { color: var(--color-muted); font-size: 12px; }\n.actions[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; justify-content: end; gap: 8px; }\n.actions[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] { min-height: 42px; padding: 10px 14px; display: inline-flex; align-items: center; justify-content: center; border-radius: 9px; font-size: 12px; font-weight: 800; text-decoration: none; }\n.whatsapp[_ngcontent-%COMP%] { color: #14643f; border: 1px solid #8fceb0; background: #eefaf4; }\n.profile-link[_ngcontent-%COMP%] { color: #fff; background: var(--color-primary); }\n\n@media (max-width: 640px) {\n  .tutor-card[_ngcontent-%COMP%] { grid-template-columns: 92px minmax(0, 1fr); }\n  .portrait[_ngcontent-%COMP%] { min-height: 118px; align-self: start; font-size: 24px; }\n  .card-body[_ngcontent-%COMP%] { padding: 17px; }\n  h2[_ngcontent-%COMP%] { font-size: 19px; }\n  .headline[_ngcontent-%COMP%] { font-size: 13px; }\n  .card-footer[_ngcontent-%COMP%] { align-items: stretch; flex-direction: column; }\n  .actions[_ngcontent-%COMP%] { justify-content: stretch; }\n  .actions[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] { flex: 1; }\n}\n\n@media (max-width: 360px) {\n  .tutor-card[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\n  .portrait[_ngcontent-%COMP%] { min-height: 180px; }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(TutorCardComponent, [{
        type: Component,
        args: [{ selector: 'app-tutor-card', standalone: true, imports: [CurrencyPipe, NgOptimizedImage, RouterLink], template: "<article class=\"tutor-card\">\n  <div class=\"portrait\" aria-hidden=\"true\">\n    @if (tutor.profileImageUrl && !imageFailed) {\n      <img [ngSrc]=\"tutor.profileImageUrl\" width=\"220\" height=\"260\" [alt]=\"tutor.displayName\" (error)=\"imageFailed = true\">\n    } @else {\n      <span>{{ initials }}</span>\n    }\n  </div>\n\n  <div class=\"card-body\">\n    @if (tutor.verifiedProfile) {\n      <span class=\"verified\"><span aria-hidden=\"true\">\u2713</span> Profile reviewed</span>\n    }\n    <h2><a [routerLink]=\"['/tutors', tutor.slug]\">{{ tutor.displayName }}</a></h2>\n    <p class=\"location\">{{ location || 'South Africa' }} \u00B7 {{ lessonMode }}</p>\n    @if (tutor.headline) {\n      <p class=\"headline\">{{ tutor.headline }}</p>\n    }\n\n    <div class=\"chips\" aria-label=\"Subjects and levels\">\n      @for (subject of tutor.subjects.slice(0, 3); track subject.id) {\n        <span>{{ subject.name }}</span>\n      }\n      @if (tutor.subjects.length > 3) {\n        <span>+{{ tutor.subjects.length - 3 }}</span>\n      }\n    </div>\n\n    <div class=\"facts\">\n      @if (tutor.levels.length) { <span>{{ tutor.levels.slice(0, 3).join(' \u00B7 ') }}</span> }\n      @if (tutor.yearsExperience !== null) {\n        <span>{{ tutor.yearsExperience }} {{ tutor.yearsExperience === 1 ? 'year' : 'years' }} experience</span>\n      }\n    </div>\n\n    <div class=\"card-footer\">\n      <div class=\"price\">\n        @if (tutor.hourlyRate !== null) {\n          <strong>{{ tutor.hourlyRate | currency:'ZAR':'symbol-narrow':'1.0-2' }}</strong><span>/hour</span>\n        } @else {\n          <span>Ask about lesson rates</span>\n        }\n      </div>\n      <div class=\"actions\">\n        @if (tutor.contact.whatsappUrl) {\n          <a class=\"whatsapp\" [href]=\"tutor.contact.whatsappUrl\" target=\"_blank\" rel=\"noopener noreferrer\">WhatsApp</a>\n        }\n        <a class=\"profile-link\" [routerLink]=\"['/tutors', tutor.slug]\">View profile</a>\n      </div>\n    </div>\n  </div>\n</article>\n", styles: [".tutor-card {\n  display: grid;\n  grid-template-columns: 180px minmax(0, 1fr);\n  overflow: hidden;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-card);\n  background: #fff;\n  box-shadow: var(--shadow-card);\n}\n\n.portrait { min-height: 248px; display: grid; place-items: center; background: #dceaf3; color: var(--color-primary); font-size: 40px; font-weight: 800; }\n.portrait img { width: 100%; height: 100%; object-fit: cover; }\n.card-body { min-width: 0; padding: 24px; }\n.verified { display: inline-flex; gap: 6px; align-items: center; color: #14643f; font-size: 12px; font-weight: 800; }\nh2 { margin: 8px 0 4px; color: var(--color-navy); font-size: 23px; }\nh2 a { color: inherit; text-decoration: none; }\nh2 a:hover { color: var(--color-primary); }\n.location, .headline { margin: 0; }\n.location { color: var(--color-muted); font-size: 13px; }\n.headline { margin-top: 14px; line-height: 1.55; }\n.chips { margin-top: 16px; display: flex; flex-wrap: wrap; gap: 7px; }\n.chips span { padding: 6px 9px; border-radius: 999px; color: var(--color-primary-dark); background: var(--color-primary-soft); font-size: 11px; font-weight: 700; }\n.facts { margin-top: 14px; display: grid; gap: 4px; color: var(--color-muted); font-size: 12px; }\n.card-footer { margin-top: 20px; padding-top: 17px; display: flex; align-items: end; justify-content: space-between; gap: 18px; border-top: 1px solid var(--color-border); }\n.price strong { color: var(--color-navy); font-size: 21px; }\n.price span { color: var(--color-muted); font-size: 12px; }\n.actions { display: flex; flex-wrap: wrap; justify-content: end; gap: 8px; }\n.actions a { min-height: 42px; padding: 10px 14px; display: inline-flex; align-items: center; justify-content: center; border-radius: 9px; font-size: 12px; font-weight: 800; text-decoration: none; }\n.whatsapp { color: #14643f; border: 1px solid #8fceb0; background: #eefaf4; }\n.profile-link { color: #fff; background: var(--color-primary); }\n\n@media (max-width: 640px) {\n  .tutor-card { grid-template-columns: 92px minmax(0, 1fr); }\n  .portrait { min-height: 118px; align-self: start; font-size: 24px; }\n  .card-body { padding: 17px; }\n  h2 { font-size: 19px; }\n  .headline { font-size: 13px; }\n  .card-footer { align-items: stretch; flex-direction: column; }\n  .actions { justify-content: stretch; }\n  .actions a { flex: 1; }\n}\n\n@media (max-width: 360px) {\n  .tutor-card { grid-template-columns: 1fr; }\n  .portrait { min-height: 180px; }\n}\n"] }]
    }], null, { tutor: [{
            type: Input,
            args: [{ required: true }]
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(TutorCardComponent, { className: "TutorCardComponent", filePath: "src/app/components/tutor-card/tutor-card.component.ts", lineNumber: 13 }); })();
