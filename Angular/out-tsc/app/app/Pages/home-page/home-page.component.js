import { Component } from '@angular/core';
import { NavComponent } from "../../Components/nav/nav.component";
import { LandingHomeComponent } from "../../Components/landing-home/landing-home.component";
import { AboutComponent } from "../../Components/about/about.component";
import { ServicesComponent } from "../../Components/services/services.component";
import { OfficialResourcesComponent } from "../../Components/official-resources/official-resources.component";
import { SponsorsComponent } from "../../Components/sponsors/sponsors.component";
import { ContactformComponent } from "../../Components/contactform/contactform.component";
import { FooterComponent } from "../../Components/footer/footer.component";
import * as i0 from "@angular/core";
export class HomePageComponent {
    static ɵfac = function HomePageComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || HomePageComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: HomePageComponent, selectors: [["app-home-page"]], decls: 8, vars: 0, template: function HomePageComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-nav")(1, "app-landing-home")(2, "app-services")(3, "app-official-resources")(4, "app-about")(5, "app-sponsors")(6, "app-contactform")(7, "app-footer");
        } }, dependencies: [NavComponent, LandingHomeComponent, ServicesComponent, OfficialResourcesComponent, AboutComponent, SponsorsComponent, ContactformComponent, FooterComponent], styles: ["[_nghost-%COMP%] {\n  display: block;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(HomePageComponent, [{
        type: Component,
        args: [{ selector: 'app-home-page', imports: [NavComponent, LandingHomeComponent, ServicesComponent, OfficialResourcesComponent, AboutComponent, SponsorsComponent, ContactformComponent, FooterComponent], template: "<app-nav></app-nav>\n<app-landing-home></app-landing-home>\n<app-services></app-services>\n<app-official-resources></app-official-resources>\n<app-about></app-about>\n<app-sponsors></app-sponsors>\n<app-contactform></app-contactform>\n<app-footer></app-footer>\n", styles: [":host {\n  display: block;\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(HomePageComponent, { className: "HomePageComponent", filePath: "src/app/pages/home-page/home-page.component.ts", lineNumber: 18 }); })();
