import { Component } from '@angular/core';
import { NavComponent } from "../../Components/nav/nav.component";
import { ForpapersandmemosComponent } from "../../Components/forpapersandmemos/forpapersandmemos.component";
import { FooterComponent } from "../../Components/footer/footer.component";
import * as i0 from "@angular/core";
export class ExampaperspageComponent {
    static ɵfac = function ExampaperspageComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ExampaperspageComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ExampaperspageComponent, selectors: [["app-exampaperspage"]], decls: 3, vars: 0, template: function ExampaperspageComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-nav")(1, "app-forpapersandmemos")(2, "app-footer");
        } }, dependencies: [NavComponent, ForpapersandmemosComponent, FooterComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ExampaperspageComponent, [{
        type: Component,
        args: [{ selector: 'app-exampaperspage', imports: [NavComponent, ForpapersandmemosComponent, FooterComponent], template: "<app-nav></app-nav>\n<app-forpapersandmemos></app-forpapersandmemos>\n<app-footer></app-footer>" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ExampaperspageComponent, { className: "ExampaperspageComponent", filePath: "src/app/pages/exampaperspage/exampaperspage.component.ts", lineNumber: 13 }); })();
