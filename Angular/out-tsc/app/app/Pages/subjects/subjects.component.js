import { Component } from '@angular/core';
import { NavComponent } from "../../Components/nav/nav.component";
import { FooterComponent } from "../../Components/footer/footer.component";
import { SubjectsearchandcardsComponent } from "../../Components/subjectsearchandcards/subjectsearchandcards.component";
import * as i0 from "@angular/core";
export class SubjectsComponent {
    static ɵfac = function SubjectsComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SubjectsComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SubjectsComponent, selectors: [["app-subjects"]], decls: 3, vars: 0, template: function SubjectsComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-nav")(1, "app-subjectsearchandcards")(2, "app-footer");
        } }, dependencies: [NavComponent, FooterComponent, SubjectsearchandcardsComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SubjectsComponent, [{
        type: Component,
        args: [{ selector: 'app-subjects', imports: [NavComponent, FooterComponent, SubjectsearchandcardsComponent], template: "<app-nav></app-nav>\n<app-subjectsearchandcards></app-subjectsearchandcards>\n<app-footer></app-footer>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SubjectsComponent, { className: "SubjectsComponent", filePath: "src/app/pages/subjects/subjects.component.ts", lineNumber: 12 }); })();
