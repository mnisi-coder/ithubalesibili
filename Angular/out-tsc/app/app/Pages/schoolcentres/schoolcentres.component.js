import { Component } from '@angular/core';
import { ForallComponent } from "../../Components/forall/forall.component";
import { NavComponent } from "../../Components/nav/nav.component";
import { FooterComponent } from "../../Components/footer/footer.component";
import * as i0 from "@angular/core";
export class SchoolcentresComponent {
    static ɵfac = function SchoolcentresComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SchoolcentresComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SchoolcentresComponent, selectors: [["app-schoolcentres"]], decls: 3, vars: 0, template: function SchoolcentresComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-nav")(1, "app-forall")(2, "app-footer");
        } }, dependencies: [ForallComponent, NavComponent, FooterComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SchoolcentresComponent, [{
        type: Component,
        args: [{ selector: 'app-schoolcentres', imports: [ForallComponent, NavComponent, FooterComponent], template: "<app-nav></app-nav>\n<app-forall></app-forall>\n<app-footer></app-footer>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SchoolcentresComponent, { className: "SchoolcentresComponent", filePath: "src/app/pages/schoolcentres/schoolcentres.component.ts", lineNumber: 12 }); })();
