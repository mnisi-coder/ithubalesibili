import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import * as i0 from "@angular/core";
export class FooterComponent {
    currentYear = new Date().getFullYear();
    static ɵfac = function FooterComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || FooterComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: FooterComponent, selectors: [["app-footer"]], decls: 32, vars: 1, consts: [[1, "footer"], [1, "footer-main"], [1, "footer-brand"], ["src", "/assets/secondchance.png", "alt", "Second Chance Directory"], ["aria-label", "Footer navigation", 1, "footer-links"], ["routerLink", "/"], ["routerLink", "/learning-centres"], ["routerLink", "/subjects"], ["routerLink", "/", "fragment", "contact"], [1, "footer-information"], [1, "footer-bottom"]], template: function FooterComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "footer", 0)(1, "div", 1)(2, "div", 2);
            i0.ɵɵelement(3, "img", 3);
            i0.ɵɵelementStart(4, "p");
            i0.ɵɵtext(5, "Helping South African learners reconnect with education and examination resources.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(6, "nav", 4)(7, "h2");
            i0.ɵɵtext(8, "Explore");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "a", 5);
            i0.ɵɵtext(10, "Home");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "a", 6);
            i0.ɵɵtext(12, "Learning Centres");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "a", 7);
            i0.ɵɵtext(14, "Exam Papers");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "a", 8);
            i0.ɵɵtext(16, "Contact");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(17, "div", 9)(18, "h2");
            i0.ɵɵtext(19, "Important information");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(20, "p");
            i0.ɵɵtext(21, "Centre details may change. Always confirm current requirements directly with the learning centre.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(22, "p");
            i0.ɵɵtext(23, "Exam resources link to the South African Department of Basic Education website.");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(24, "div", 10)(25, "p");
            i0.ɵɵtext(26);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(27, "p");
            i0.ɵɵtext(28, "Built by ");
            i0.ɵɵelementStart(29, "strong");
            i0.ɵɵtext(30, "Paw Print Tech Solutions");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(31, ".");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(26);
            i0.ɵɵtextInterpolate1("\u00A9 ", ctx.currentYear, " Second Chance Directory. All rights reserved.");
        } }, dependencies: [RouterLink], styles: [".footer[_ngcontent-%COMP%] {\n  width: 100%;\n  color: #c4d1dc;\n  background: #091d30;\n}\n\n.footer-main[_ngcontent-%COMP%] {\n  width: min(calc(100% - var(--layout-gutter)), var(--content-width));\n  margin: 0 auto;\n  padding: 58px 0 42px;\n  display: grid;\n  grid-template-columns: 1.2fr 0.7fr 1.1fr;\n  gap: 70px;\n}\n\n.footer-brand[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 138px;\n  padding: 7px;\n  border-radius: 10px;\n  background: #ffffff;\n}\n\n.footer-brand[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], \n.footer-information[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #9eb0bf;\n  font-size: 12px;\n  line-height: 1.75;\n}\n\n.footer-brand[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  max-width: 330px;\n  margin: 17px 0 0;\n}\n\n.footer[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 16px;\n  color: #ffffff;\n  font-size: 14px;\n}\n\n.footer-links[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 10px;\n}\n\n.footer-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  min-height: 28px;\n  color: #b9c8d4;\n  font-size: 12px;\n  text-decoration: none;\n}\n\n.footer-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: #ffffff;\n}\n\n.footer-information[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 10px;\n}\n\n.footer-bottom[_ngcontent-%COMP%] {\n  width: min(calc(100% - var(--layout-gutter)), var(--content-width));\n  margin: 0 auto;\n  padding: 20px 0;\n  display: flex;\n  justify-content: space-between;\n  gap: 20px;\n  border-top: 1px solid rgba(255, 255, 255, 0.1);\n}\n\n.footer-bottom[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #8498a9;\n  font-size: 11px;\n}\n\n.footer-bottom[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #c4d1dc;\n  font-weight: 700;\n}\n\n@media (max-width: 760px) {\n  .footer-main[_ngcontent-%COMP%] {\n    width: min(calc(100% - var(--layout-gutter-mobile)), var(--content-width));\n    grid-template-columns: 1fr;\n    gap: 34px;\n  }\n\n  .footer-bottom[_ngcontent-%COMP%] {\n    width: min(calc(100% - var(--layout-gutter-mobile)), var(--content-width));\n    flex-direction: column;\n    text-align: center;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(FooterComponent, [{
        type: Component,
        args: [{ selector: 'app-footer', imports: [RouterLink], template: "<footer class=\"footer\">\n  <div class=\"footer-main\">\n    <div class=\"footer-brand\">\n      <img src=\"/assets/secondchance.png\" alt=\"Second Chance Directory\">\n      <p>Helping South African learners reconnect with education and examination resources.</p>\n    </div>\n\n    <nav class=\"footer-links\" aria-label=\"Footer navigation\">\n      <h2>Explore</h2>\n      <a routerLink=\"/\">Home</a>\n      <a routerLink=\"/learning-centres\">Learning Centres</a>\n      <a routerLink=\"/subjects\">Exam Papers</a>\n      <a routerLink=\"/\" fragment=\"contact\">Contact</a>\n    </nav>\n\n    <div class=\"footer-information\">\n      <h2>Important information</h2>\n      <p>Centre details may change. Always confirm current requirements directly with the learning centre.</p>\n      <p>Exam resources link to the South African Department of Basic Education website.</p>\n    </div>\n  </div>\n\n  <div class=\"footer-bottom\">\n    <p>\u00A9 {{ currentYear }} Second Chance Directory. All rights reserved.</p>\n    <p>Built by <strong>Paw Print Tech Solutions</strong>.</p>\n  </div>\n</footer>\n", styles: [".footer {\n  width: 100%;\n  color: #c4d1dc;\n  background: #091d30;\n}\n\n.footer-main {\n  width: min(calc(100% - var(--layout-gutter)), var(--content-width));\n  margin: 0 auto;\n  padding: 58px 0 42px;\n  display: grid;\n  grid-template-columns: 1.2fr 0.7fr 1.1fr;\n  gap: 70px;\n}\n\n.footer-brand img {\n  width: 138px;\n  padding: 7px;\n  border-radius: 10px;\n  background: #ffffff;\n}\n\n.footer-brand p,\n.footer-information p {\n  color: #9eb0bf;\n  font-size: 12px;\n  line-height: 1.75;\n}\n\n.footer-brand p {\n  max-width: 330px;\n  margin: 17px 0 0;\n}\n\n.footer h2 {\n  margin: 0 0 16px;\n  color: #ffffff;\n  font-size: 14px;\n}\n\n.footer-links {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 10px;\n}\n\n.footer-links a {\n  min-height: 28px;\n  color: #b9c8d4;\n  font-size: 12px;\n  text-decoration: none;\n}\n\n.footer-links a:hover {\n  color: #ffffff;\n}\n\n.footer-information p {\n  margin: 0 0 10px;\n}\n\n.footer-bottom {\n  width: min(calc(100% - var(--layout-gutter)), var(--content-width));\n  margin: 0 auto;\n  padding: 20px 0;\n  display: flex;\n  justify-content: space-between;\n  gap: 20px;\n  border-top: 1px solid rgba(255, 255, 255, 0.1);\n}\n\n.footer-bottom p {\n  margin: 0;\n  color: #8498a9;\n  font-size: 11px;\n}\n\n.footer-bottom strong {\n  color: #c4d1dc;\n  font-weight: 700;\n}\n\n@media (max-width: 760px) {\n  .footer-main {\n    width: min(calc(100% - var(--layout-gutter-mobile)), var(--content-width));\n    grid-template-columns: 1fr;\n    gap: 34px;\n  }\n\n  .footer-bottom {\n    width: min(calc(100% - var(--layout-gutter-mobile)), var(--content-width));\n    flex-direction: column;\n    text-align: center;\n  }\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(FooterComponent, { className: "FooterComponent", filePath: "src/app/components/footer/footer.component.ts", lineNumber: 10 }); })();
