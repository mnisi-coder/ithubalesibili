import { Component } from '@angular/core';
import { NavComponent } from "../../Components/nav/nav.component";
import { FooterComponent } from "../../Components/footer/footer.component";
import { CentredetailsComponent } from "../../Components/centredetails/centredetails.component";
import * as i0 from "@angular/core";
export class CentredetailspageComponent {
    static ɵfac = function CentredetailspageComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CentredetailspageComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CentredetailspageComponent, selectors: [["app-centredetailspage"]], decls: 3, vars: 0, template: function CentredetailspageComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-nav")(1, "app-centredetails")(2, "app-footer");
        } }, dependencies: [NavComponent, FooterComponent, CentredetailsComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CentredetailspageComponent, [{
        type: Component,
        args: [{ selector: 'app-centredetailspage', imports: [NavComponent, FooterComponent, CentredetailsComponent], template: "<app-nav></app-nav>\n<app-centredetails></app-centredetails>\n<app-footer></app-footer>" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CentredetailspageComponent, { className: "CentredetailspageComponent", filePath: "src/app/pages/centredetailspage/centredetailspage.component.ts", lineNumber: 12 }); })();
