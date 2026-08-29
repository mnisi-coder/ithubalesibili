import { Component } from '@angular/core';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
export class ServicesComponent {
    router;
    constructor(router) {
        this.router = router;
    }
    learningcentres() {
        this.router.navigate(['learning-centres']);
    }
    examPapers() {
        this.router.navigate(['/subjects']);
    }
    static ɵfac = function ServicesComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ServicesComponent)(i0.ɵɵdirectiveInject(i1.Router)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ServicesComponent, selectors: [["app-services"]], decls: 31, vars: 0, consts: [["aria-labelledby", "services-title", 1, "services-section"], [1, "section-heading"], ["id", "services-title"], [1, "services-grid"], ["type", "button", 1, "service-card", 3, "click"], [1, "icon-wrap"], ["aria-hidden", "true", 1, "fa-solid", "fa-school"], [1, "card-copy"], [1, "card-link"], ["aria-hidden", "true", 1, "fa-solid", "fa-arrow-right"], ["aria-hidden", "true", 1, "fa-solid", "fa-file-lines"]], template: function ServicesComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "div", 1)(2, "span");
            i0.ɵɵtext(3, "Start here");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "h2", 2);
            i0.ɵɵtext(5, "Continue your education");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "p");
            i0.ɵɵtext(7, "Choose the support you need today.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(8, "div", 3)(9, "button", 4);
            i0.ɵɵlistener("click", function ServicesComponent_Template_button_click_9_listener() { return ctx.learningcentres(); });
            i0.ɵɵelementStart(10, "span", 5);
            i0.ɵɵelement(11, "i", 6);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "span", 7)(13, "strong");
            i0.ɵɵtext(14, "Find Learning Centres");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "small");
            i0.ɵɵtext(16, "Search second chance and community learning centres across South Africa.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(17, "span", 8);
            i0.ɵɵtext(18, "Explore centres ");
            i0.ɵɵelement(19, "i", 9);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(20, "button", 4);
            i0.ɵɵlistener("click", function ServicesComponent_Template_button_click_20_listener() { return ctx.examPapers(); });
            i0.ɵɵelementStart(21, "span", 5);
            i0.ɵɵelement(22, "i", 10);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "span", 7)(24, "strong");
            i0.ɵɵtext(25, "Browse Exam Papers");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(26, "small");
            i0.ɵɵtext(27, "Find Grade 12 question papers, memos, answer books and addenda.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(28, "span", 8);
            i0.ɵɵtext(29, "Browse subjects ");
            i0.ɵɵelement(30, "i", 9);
            i0.ɵɵelementEnd()()()();
        } }, styles: [".services-section[_ngcontent-%COMP%] {\n  width: min(calc(100% - var(--layout-gutter)), var(--content-width));\n  margin: 0 auto;\n  padding: var(--section-space) 0;\n}\n\n.section-heading[_ngcontent-%COMP%] {\n  max-width: 650px;\n  margin-bottom: 34px;\n}\n\n.section-heading[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  color: var(--color-accent);\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 1.6px;\n  text-transform: uppercase;\n}\n\n.section-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 8px 0 10px;\n  color: var(--color-navy);\n  font-size: clamp(30px, 4vw, 42px);\n  line-height: 1.18;\n}\n\n.section-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--color-muted);\n}\n\n.services-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 24px;\n}\n\n.service-card[_ngcontent-%COMP%] {\n  min-height: 250px;\n  padding: 30px;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-card);\n  color: inherit;\n  text-align: left;\n  background: #ffffff;\n  box-shadow: var(--shadow-card);\n  cursor: pointer;\n  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;\n}\n\n.service-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-5px);\n  border-color: #a9cfe5;\n  box-shadow: var(--shadow-card-hover);\n}\n\n.icon-wrap[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  margin-bottom: 24px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 14px;\n  color: var(--color-primary);\n  background: var(--color-primary-soft);\n  font-size: 22px;\n}\n\n.card-copy[_ngcontent-%COMP%] {\n  display: block;\n}\n\n.card-copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \n.card-copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n}\n\n.card-copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  margin-bottom: 10px;\n  color: var(--color-navy);\n  font-size: 21px;\n}\n\n.card-copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  font-size: 14px;\n  line-height: 1.7;\n}\n\n.card-link[_ngcontent-%COMP%] {\n  margin-top: auto;\n  padding-top: 24px;\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  color: var(--color-primary);\n  font-size: 13px;\n  font-weight: 700;\n}\n\n.card-link[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  transition: transform 0.2s ease;\n}\n\n.service-card[_ngcontent-%COMP%]:hover   .card-link[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  transform: translateX(4px);\n}\n\n@media (max-width: 700px) {\n  .services-section[_ngcontent-%COMP%] {\n    width: min(calc(100% - var(--layout-gutter-mobile)), var(--content-width));\n    padding: var(--section-space-mobile) 0;\n  }\n\n  .services-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n\n  .service-card[_ngcontent-%COMP%] {\n    min-height: 230px;\n    padding: 24px;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ServicesComponent, [{
        type: Component,
        args: [{ selector: 'app-services', imports: [], template: "<section class=\"services-section\" aria-labelledby=\"services-title\">\n  <div class=\"section-heading\">\n    <span>Start here</span>\n    <h2 id=\"services-title\">Continue your education</h2>\n    <p>Choose the support you need today.</p>\n  </div>\n\n  <div class=\"services-grid\">\n    <button class=\"service-card\" type=\"button\" (click)=\"learningcentres()\">\n      <span class=\"icon-wrap\"><i class=\"fa-solid fa-school\" aria-hidden=\"true\"></i></span>\n      <span class=\"card-copy\">\n        <strong>Find Learning Centres</strong>\n        <small>Search second chance and community learning centres across South Africa.</small>\n      </span>\n      <span class=\"card-link\">Explore centres <i class=\"fa-solid fa-arrow-right\" aria-hidden=\"true\"></i></span>\n    </button>\n\n    <button class=\"service-card\" type=\"button\" (click)=\"examPapers()\">\n      <span class=\"icon-wrap\"><i class=\"fa-solid fa-file-lines\" aria-hidden=\"true\"></i></span>\n      <span class=\"card-copy\">\n        <strong>Browse Exam Papers</strong>\n        <small>Find Grade 12 question papers, memos, answer books and addenda.</small>\n      </span>\n      <span class=\"card-link\">Browse subjects <i class=\"fa-solid fa-arrow-right\" aria-hidden=\"true\"></i></span>\n    </button>\n  </div>\n</section>\n", styles: [".services-section {\n  width: min(calc(100% - var(--layout-gutter)), var(--content-width));\n  margin: 0 auto;\n  padding: var(--section-space) 0;\n}\n\n.section-heading {\n  max-width: 650px;\n  margin-bottom: 34px;\n}\n\n.section-heading > span {\n  color: var(--color-accent);\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 1.6px;\n  text-transform: uppercase;\n}\n\n.section-heading h2 {\n  margin: 8px 0 10px;\n  color: var(--color-navy);\n  font-size: clamp(30px, 4vw, 42px);\n  line-height: 1.18;\n}\n\n.section-heading p {\n  margin: 0;\n  color: var(--color-muted);\n}\n\n.services-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 24px;\n}\n\n.service-card {\n  min-height: 250px;\n  padding: 30px;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-card);\n  color: inherit;\n  text-align: left;\n  background: #ffffff;\n  box-shadow: var(--shadow-card);\n  cursor: pointer;\n  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;\n}\n\n.service-card:hover {\n  transform: translateY(-5px);\n  border-color: #a9cfe5;\n  box-shadow: var(--shadow-card-hover);\n}\n\n.icon-wrap {\n  width: 52px;\n  height: 52px;\n  margin-bottom: 24px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 14px;\n  color: var(--color-primary);\n  background: var(--color-primary-soft);\n  font-size: 22px;\n}\n\n.card-copy {\n  display: block;\n}\n\n.card-copy strong,\n.card-copy small {\n  display: block;\n}\n\n.card-copy strong {\n  margin-bottom: 10px;\n  color: var(--color-navy);\n  font-size: 21px;\n}\n\n.card-copy small {\n  color: var(--color-muted);\n  font-size: 14px;\n  line-height: 1.7;\n}\n\n.card-link {\n  margin-top: auto;\n  padding-top: 24px;\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  color: var(--color-primary);\n  font-size: 13px;\n  font-weight: 700;\n}\n\n.card-link i {\n  transition: transform 0.2s ease;\n}\n\n.service-card:hover .card-link i {\n  transform: translateX(4px);\n}\n\n@media (max-width: 700px) {\n  .services-section {\n    width: min(calc(100% - var(--layout-gutter-mobile)), var(--content-width));\n    padding: var(--section-space-mobile) 0;\n  }\n\n  .services-grid {\n    grid-template-columns: 1fr;\n  }\n\n  .service-card {\n    min-height: 230px;\n    padding: 24px;\n  }\n}\n"] }]
    }], () => [{ type: i1.Router }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ServicesComponent, { className: "ServicesComponent", filePath: "src/app/components/services/services.component.ts", lineNumber: 9 }); })();
