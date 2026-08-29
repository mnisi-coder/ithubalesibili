import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { schools } from '../../data/schools';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
import * as i2 from "@angular/common";
function CentredetailsComponent_main_0_li_54_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵelement(1, "i", 32);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const requirement_r3 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(requirement_r3);
} }
function CentredetailsComponent_main_0_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "main", 2)(1, "nav", 3)(2, "a", 4);
    i0.ɵɵtext(3, "Home");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "i", 5);
    i0.ɵɵelementStart(5, "a", 6);
    i0.ɵɵtext(6, "Learning Centres");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(7, "i", 5);
    i0.ɵɵelementStart(8, "span", 7);
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "a", 8);
    i0.ɵɵelement(11, "i", 9);
    i0.ɵɵtext(12, " Back to all centres ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "header", 10)(14, "div", 11)(15, "span", 12);
    i0.ɵɵelement(16, "i", 13);
    i0.ɵɵtext(17, " Second Chance Centre");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "h1");
    i0.ɵɵtext(19);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "p");
    i0.ɵɵelement(21, "i", 14);
    i0.ɵɵtext(22);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(23, "div", 15)(24, "a", 16);
    i0.ɵɵelement(25, "i", 17);
    i0.ɵɵtext(26, " Get Directions ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "button", 18);
    i0.ɵɵlistener("click", function CentredetailsComponent_main_0_Template_button_click_27_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.shareCentre()); });
    i0.ɵɵelement(28, "i", 19);
    i0.ɵɵtext(29, " Share Centre ");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(30, "section", 20)(31, "article", 21)(32, "span", 22);
    i0.ɵɵelement(33, "i", 14);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "div")(35, "h2");
    i0.ɵɵtext(36, "Centre address");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(37, "p");
    i0.ɵɵtext(38);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(39, "article", 23)(40, "span", 22);
    i0.ɵɵelement(41, "i", 24);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(42, "div")(43, "h2");
    i0.ɵɵtext(44, "Verification status");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(45, "p");
    i0.ɵɵtext(46);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(47, "section", 25)(48, "div", 26)(49, "span");
    i0.ɵɵtext(50, "Before you register");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(51, "h2", 27);
    i0.ɵɵtext(52, "Registration requirements");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(53, "ul", 28);
    i0.ɵɵtemplate(54, CentredetailsComponent_main_0_li_54_Template, 4, 1, "li", 29);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(55, "aside", 30);
    i0.ɵɵelement(56, "i", 31);
    i0.ɵɵelementStart(57, "p");
    i0.ɵɵtext(58, "Centre details and registration requirements may change. Please confirm current information directly with the centre before travelling or registering.");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(9);
    i0.ɵɵtextInterpolate(ctx_r1.school.slug);
    i0.ɵɵadvance(10);
    i0.ɵɵtextInterpolate(ctx_r1.school.slug);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.school.location);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("href", ctx_r1.getDirectionsUrl(), i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(14);
    i0.ɵɵtextInterpolate(ctx_r1.school.address);
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(ctx_r1.school.lastVerified ? "Last verified " + ctx_r1.school.lastVerified : "Verification is still in progress.");
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("ngForOf", ctx_r1.school.requirements);
} }
function CentredetailsComponent_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "main", 33)(1, "div");
    i0.ɵɵelement(2, "i", 34);
    i0.ɵɵelementStart(3, "h1");
    i0.ɵɵtext(4, "Centre not found");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6, "The centre link may be incorrect or the listing may no longer be available.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "a", 6);
    i0.ɵɵtext(8, "Return to learning centres");
    i0.ɵɵelementEnd()()();
} }
export class CentredetailsComponent {
    route;
    school;
    constructor(route) {
        this.route = route;
    }
    ngOnInit() {
        const slug = this.route.snapshot.paramMap.get('slug');
        this.school = schools.find(school => school.slug === slug);
    }
    getDirectionsUrl() {
        return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(this.school.address)}`;
    }
    shareCentre() {
        if (navigator.share) {
            navigator.share({
                title: this.school.slug,
                text: 'Check out this Second Chance Centre',
                url: window.location.href
            });
        }
        else {
            navigator.clipboard.writeText(window.location.href);
            alert('Link copied to clipboard');
        }
    }
    static ɵfac = function CentredetailsComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CentredetailsComponent)(i0.ɵɵdirectiveInject(i1.ActivatedRoute)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CentredetailsComponent, selectors: [["app-centredetails"]], decls: 3, vars: 2, consts: [["notFound", ""], ["class", "centre-page detail-page", 4, "ngIf", "ngIfElse"], [1, "centre-page", "detail-page"], ["aria-label", "Breadcrumb", 1, "breadcrumb"], ["routerLink", "/"], ["aria-hidden", "true", 1, "fa-solid", "fa-chevron-right"], ["routerLink", "/learning-centres"], ["aria-current", "page"], ["routerLink", "/learning-centres", 1, "back-link"], ["aria-hidden", "true", 1, "fa-solid", "fa-arrow-left"], [1, "centre-hero"], [1, "hero-copy"], [1, "centre-label"], ["aria-hidden", "true", 1, "fa-solid", "fa-school"], ["aria-hidden", "true", 1, "fa-solid", "fa-location-dot"], [1, "hero-actions"], ["target", "_blank", "rel", "noopener noreferrer", 3, "href"], ["aria-hidden", "true", 1, "fa-solid", "fa-diamond-turn-right"], ["type", "button", 3, "click"], ["aria-hidden", "true", 1, "fa-solid", "fa-share-nodes"], [1, "details-grid"], [1, "detail-card", "address-card"], [1, "card-icon"], [1, "detail-card", "verification-card"], ["aria-hidden", "true", 1, "fa-solid", "fa-shield-halved"], ["aria-labelledby", "requirements-title", 1, "requirements-card"], [1, "section-heading"], ["id", "requirements-title"], [1, "requirements-list"], [4, "ngFor", "ngForOf"], [1, "information-notice"], ["aria-hidden", "true", 1, "fa-solid", "fa-circle-info"], ["aria-hidden", "true", 1, "fa-solid", "fa-check"], [1, "detail-not-found"], ["aria-hidden", "true", 1, "fa-solid", "fa-school-circle-xmark"]], template: function CentredetailsComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵtemplate(0, CentredetailsComponent_main_0_Template, 59, 7, "main", 1)(1, CentredetailsComponent_ng_template_1_Template, 9, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
        } if (rf & 2) {
            const notFound_r4 = i0.ɵɵreference(2);
            i0.ɵɵproperty("ngIf", ctx.school)("ngIfElse", notFound_r4);
        } }, dependencies: [CommonModule, i2.NgForOf, i2.NgIf, RouterLink], styles: [".centre-hero[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: 340px;\n  padding: 48px;\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 30px;\n  overflow: hidden;\n  border-radius: var(--radius-large);\n  color: #ffffff;\n  background:\n    radial-gradient(circle at 88% 12%, rgba(125, 211, 252, 0.26), transparent 28%),\n    linear-gradient(135deg, #0f2740, #0b5f93);\n  box-shadow: var(--shadow-card-hover);\n}\n\n.centre-hero[_ngcontent-%COMP%]::after {\n  content: '';\n  position: absolute;\n  right: -90px;\n  bottom: -130px;\n  width: 330px;\n  height: 330px;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  border-radius: 50%;\n}\n\n.hero-copy[_ngcontent-%COMP%], \n.hero-actions[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n}\n\n.centre-label[_ngcontent-%COMP%] {\n  padding: 8px 13px;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.1);\n  font-size: 11px;\n  font-weight: 700;\n}\n\n.centre-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  max-width: 720px;\n  margin: 18px 0 12px;\n  font-size: clamp(34px, 5vw, 54px);\n  line-height: 1.13;\n}\n\n.centre-hero[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  display: flex;\n  align-items: flex-start;\n  gap: 9px;\n  color: #d8e6f0;\n  font-size: 14px;\n}\n\n.hero-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.hero-actions[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], \n.hero-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  min-height: var(--control-height);\n  padding: 12px 17px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 9px;\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  border-radius: var(--radius-small);\n  color: #ffffff;\n  background: rgba(255, 255, 255, 0.11);\n  font-size: 12px;\n  font-weight: 700;\n  text-decoration: none;\n  cursor: pointer;\n  backdrop-filter: blur(7px);\n}\n\n.details-grid[_ngcontent-%COMP%] {\n  margin-top: 24px;\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 22px;\n}\n\n.detail-card[_ngcontent-%COMP%] {\n  padding: 25px;\n  display: flex;\n  gap: 17px;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-card);\n  background: #ffffff;\n  box-shadow: var(--shadow-card);\n}\n\n.card-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  flex: 0 0 44px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 12px;\n  color: var(--color-primary);\n  background: var(--color-primary-soft);\n}\n\n.detail-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 1px 0 7px;\n  color: var(--color-navy);\n  font-size: 16px;\n}\n\n.detail-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--color-muted);\n  font-size: 13px;\n  line-height: 1.7;\n}\n\n.requirements-card[_ngcontent-%COMP%] {\n  margin-top: 24px;\n  padding: 32px;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-card);\n  background: #ffffff;\n  box-shadow: var(--shadow-card);\n}\n\n.section-heading[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  color: var(--color-accent-dark);\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 1px;\n  text-transform: uppercase;\n}\n\n.section-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 6px 0 24px;\n  color: var(--color-navy);\n  font-size: 24px;\n}\n\n.requirements-list[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 0;\n  display: grid;\n  gap: 12px;\n  list-style: none;\n}\n\n.requirements-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 15px 17px;\n  display: flex;\n  align-items: flex-start;\n  gap: 13px;\n  border: 1px solid #e5ebf0;\n  border-radius: 12px;\n  color: #44566a;\n  background: #f9fbfd;\n  font-size: 13px;\n  line-height: 1.65;\n}\n\n.requirements-list[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  flex: 0 0 24px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  color: #17663a;\n  background: #dff5e9;\n  font-size: 10px;\n}\n\n.information-notice[_ngcontent-%COMP%] {\n  margin-top: 20px;\n  padding: 17px 19px;\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  border: 1px solid #f3d6b9;\n  border-radius: 12px;\n  color: #76502e;\n  background: #fff8f0;\n}\n\n.information-notice[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  line-height: 1.65;\n}\n\n@media (max-width: 760px) {\n  .centre-hero[_ngcontent-%COMP%] {\n    min-height: 0;\n    padding: 30px 20px;\n    flex-direction: column;\n    align-items: stretch;\n    justify-content: flex-end;\n    gap: 26px;\n    border-radius: 16px;\n  }\n\n  .centre-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: clamp(28px, 9vw, 40px);\n    overflow-wrap: anywhere;\n  }\n\n  .centre-hero[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    overflow-wrap: anywhere;\n  }\n\n  .hero-actions[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], \n   .hero-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    width: 100%;\n    min-height: 48px;\n  }\n\n  .details-grid[_ngcontent-%COMP%] {\n    margin-top: 16px;\n    grid-template-columns: 1fr;\n    gap: 16px;\n  }\n\n  .detail-card[_ngcontent-%COMP%] {\n    padding: 20px;\n  }\n\n  .requirements-card[_ngcontent-%COMP%] {\n    margin-top: 16px;\n    padding: 20px;\n  }\n\n  .section-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    margin-bottom: 20px;\n    font-size: 21px;\n  }\n\n  .requirements-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n    padding: 13px 14px;\n  }\n\n  .information-notice[_ngcontent-%COMP%] {\n    margin-top: 16px;\n    padding: 15px 16px;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CentredetailsComponent, [{
        type: Component,
        args: [{ selector: 'app-centredetails', standalone: true, imports: [CommonModule, RouterLink], template: "<main class=\"centre-page detail-page\" *ngIf=\"school; else notFound\">\n  <nav class=\"breadcrumb\" aria-label=\"Breadcrumb\">\n    <a routerLink=\"/\">Home</a>\n    <i class=\"fa-solid fa-chevron-right\" aria-hidden=\"true\"></i>\n    <a routerLink=\"/learning-centres\">Learning Centres</a>\n    <i class=\"fa-solid fa-chevron-right\" aria-hidden=\"true\"></i>\n    <span aria-current=\"page\">{{ school.slug }}</span>\n  </nav>\n\n  <a class=\"back-link\" routerLink=\"/learning-centres\">\n    <i class=\"fa-solid fa-arrow-left\" aria-hidden=\"true\"></i>\n    Back to all centres\n  </a>\n\n  <header class=\"centre-hero\">\n    <div class=\"hero-copy\">\n      <span class=\"centre-label\"><i class=\"fa-solid fa-school\" aria-hidden=\"true\"></i> Second Chance Centre</span>\n      <h1>{{ school.slug }}</h1>\n      <p><i class=\"fa-solid fa-location-dot\" aria-hidden=\"true\"></i>{{ school.location }}</p>\n    </div>\n\n    <div class=\"hero-actions\">\n      <a [href]=\"getDirectionsUrl()\" target=\"_blank\" rel=\"noopener noreferrer\">\n        <i class=\"fa-solid fa-diamond-turn-right\" aria-hidden=\"true\"></i>\n        Get Directions\n      </a>\n      <button type=\"button\" (click)=\"shareCentre()\">\n        <i class=\"fa-solid fa-share-nodes\" aria-hidden=\"true\"></i>\n        Share Centre\n      </button>\n    </div>\n  </header>\n\n  <section class=\"details-grid\">\n    <article class=\"detail-card address-card\">\n      <span class=\"card-icon\"><i class=\"fa-solid fa-location-dot\" aria-hidden=\"true\"></i></span>\n      <div>\n        <h2>Centre address</h2>\n        <p>{{ school.address }}</p>\n      </div>\n    </article>\n\n    <article class=\"detail-card verification-card\">\n      <span class=\"card-icon\"><i class=\"fa-solid fa-shield-halved\" aria-hidden=\"true\"></i></span>\n      <div>\n        <h2>Verification status</h2>\n        <p>{{ school.lastVerified ? ('Last verified ' + school.lastVerified) : 'Verification is still in progress.' }}</p>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"requirements-card\" aria-labelledby=\"requirements-title\">\n    <div class=\"section-heading\">\n      <span>Before you register</span>\n      <h2 id=\"requirements-title\">Registration requirements</h2>\n    </div>\n\n    <ul class=\"requirements-list\">\n      <li *ngFor=\"let requirement of school.requirements\">\n        <i class=\"fa-solid fa-check\" aria-hidden=\"true\"></i>\n        <span>{{ requirement }}</span>\n      </li>\n    </ul>\n  </section>\n\n  <aside class=\"information-notice\">\n    <i class=\"fa-solid fa-circle-info\" aria-hidden=\"true\"></i>\n    <p>Centre details and registration requirements may change. Please confirm current information directly with the centre before travelling or registering.</p>\n  </aside>\n</main>\n\n<ng-template #notFound>\n  <main class=\"detail-not-found\">\n    <div>\n      <i class=\"fa-solid fa-school-circle-xmark\" aria-hidden=\"true\"></i>\n      <h1>Centre not found</h1>\n      <p>The centre link may be incorrect or the listing may no longer be available.</p>\n      <a routerLink=\"/learning-centres\">Return to learning centres</a>\n    </div>\n  </main>\n</ng-template>\n", styles: [".centre-hero {\n  position: relative;\n  min-height: 340px;\n  padding: 48px;\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 30px;\n  overflow: hidden;\n  border-radius: var(--radius-large);\n  color: #ffffff;\n  background:\n    radial-gradient(circle at 88% 12%, rgba(125, 211, 252, 0.26), transparent 28%),\n    linear-gradient(135deg, #0f2740, #0b5f93);\n  box-shadow: var(--shadow-card-hover);\n}\n\n.centre-hero::after {\n  content: '';\n  position: absolute;\n  right: -90px;\n  bottom: -130px;\n  width: 330px;\n  height: 330px;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  border-radius: 50%;\n}\n\n.hero-copy,\n.hero-actions {\n  position: relative;\n  z-index: 1;\n}\n\n.centre-label {\n  padding: 8px 13px;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.1);\n  font-size: 11px;\n  font-weight: 700;\n}\n\n.centre-hero h1 {\n  max-width: 720px;\n  margin: 18px 0 12px;\n  font-size: clamp(34px, 5vw, 54px);\n  line-height: 1.13;\n}\n\n.centre-hero p {\n  margin: 0;\n  display: flex;\n  align-items: flex-start;\n  gap: 9px;\n  color: #d8e6f0;\n  font-size: 14px;\n}\n\n.hero-actions {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.hero-actions a,\n.hero-actions button {\n  min-height: var(--control-height);\n  padding: 12px 17px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 9px;\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  border-radius: var(--radius-small);\n  color: #ffffff;\n  background: rgba(255, 255, 255, 0.11);\n  font-size: 12px;\n  font-weight: 700;\n  text-decoration: none;\n  cursor: pointer;\n  backdrop-filter: blur(7px);\n}\n\n.details-grid {\n  margin-top: 24px;\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 22px;\n}\n\n.detail-card {\n  padding: 25px;\n  display: flex;\n  gap: 17px;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-card);\n  background: #ffffff;\n  box-shadow: var(--shadow-card);\n}\n\n.card-icon {\n  width: 44px;\n  height: 44px;\n  flex: 0 0 44px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 12px;\n  color: var(--color-primary);\n  background: var(--color-primary-soft);\n}\n\n.detail-card h2 {\n  margin: 1px 0 7px;\n  color: var(--color-navy);\n  font-size: 16px;\n}\n\n.detail-card p {\n  margin: 0;\n  color: var(--color-muted);\n  font-size: 13px;\n  line-height: 1.7;\n}\n\n.requirements-card {\n  margin-top: 24px;\n  padding: 32px;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-card);\n  background: #ffffff;\n  box-shadow: var(--shadow-card);\n}\n\n.section-heading > span {\n  color: var(--color-accent-dark);\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 1px;\n  text-transform: uppercase;\n}\n\n.section-heading h2 {\n  margin: 6px 0 24px;\n  color: var(--color-navy);\n  font-size: 24px;\n}\n\n.requirements-list {\n  margin: 0;\n  padding: 0;\n  display: grid;\n  gap: 12px;\n  list-style: none;\n}\n\n.requirements-list li {\n  padding: 15px 17px;\n  display: flex;\n  align-items: flex-start;\n  gap: 13px;\n  border: 1px solid #e5ebf0;\n  border-radius: 12px;\n  color: #44566a;\n  background: #f9fbfd;\n  font-size: 13px;\n  line-height: 1.65;\n}\n\n.requirements-list i {\n  width: 24px;\n  height: 24px;\n  flex: 0 0 24px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  color: #17663a;\n  background: #dff5e9;\n  font-size: 10px;\n}\n\n.information-notice {\n  margin-top: 20px;\n  padding: 17px 19px;\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  border: 1px solid #f3d6b9;\n  border-radius: 12px;\n  color: #76502e;\n  background: #fff8f0;\n}\n\n.information-notice p {\n  margin: 0;\n  font-size: 12px;\n  line-height: 1.65;\n}\n\n@media (max-width: 760px) {\n  .centre-hero {\n    min-height: 0;\n    padding: 30px 20px;\n    flex-direction: column;\n    align-items: stretch;\n    justify-content: flex-end;\n    gap: 26px;\n    border-radius: 16px;\n  }\n\n  .centre-hero h1 {\n    font-size: clamp(28px, 9vw, 40px);\n    overflow-wrap: anywhere;\n  }\n\n  .centre-hero p {\n    overflow-wrap: anywhere;\n  }\n\n  .hero-actions a,\n  .hero-actions button {\n    width: 100%;\n    min-height: 48px;\n  }\n\n  .details-grid {\n    margin-top: 16px;\n    grid-template-columns: 1fr;\n    gap: 16px;\n  }\n\n  .detail-card {\n    padding: 20px;\n  }\n\n  .requirements-card {\n    margin-top: 16px;\n    padding: 20px;\n  }\n\n  .section-heading h2 {\n    margin-bottom: 20px;\n    font-size: 21px;\n  }\n\n  .requirements-list li {\n    padding: 13px 14px;\n  }\n\n  .information-notice {\n    margin-top: 16px;\n    padding: 15px 16px;\n  }\n}\n"] }]
    }], () => [{ type: i1.ActivatedRoute }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CentredetailsComponent, { className: "CentredetailsComponent", filePath: "src/app/components/centredetails/centredetails.component.ts", lineNumber: 14 }); })();
