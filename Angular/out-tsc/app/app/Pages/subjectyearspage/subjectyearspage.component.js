import { Component } from '@angular/core';
import { NavComponent } from "../../Components/nav/nav.component";
import { FooterComponent } from "../../Components/footer/footer.component";
import { SubjectyearssearchandcardsComponent } from "../../Components/subjectyearssearchandcards/subjectyearssearchandcards.component";
import * as i0 from "@angular/core";
export class SubjectyearspageComponent {
    static ɵfac = function SubjectyearspageComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SubjectyearspageComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SubjectyearspageComponent, selectors: [["app-subjectyearspage"]], decls: 3, vars: 0, template: function SubjectyearspageComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-nav")(1, "app-subjectyearssearchandcards")(2, "app-footer");
        } }, dependencies: [NavComponent, FooterComponent, SubjectyearssearchandcardsComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SubjectyearspageComponent, [{
        type: Component,
        args: [{ selector: 'app-subjectyearspage', imports: [NavComponent, FooterComponent, SubjectyearssearchandcardsComponent], template: "<app-nav></app-nav>\n<app-subjectyearssearchandcards></app-subjectyearssearchandcards>\n<app-footer></app-footer>" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SubjectyearspageComponent, { className: "SubjectyearspageComponent", filePath: "src/app/pages/subjectyearspage/subjectyearspage.component.ts", lineNumber: 12 }); })();
