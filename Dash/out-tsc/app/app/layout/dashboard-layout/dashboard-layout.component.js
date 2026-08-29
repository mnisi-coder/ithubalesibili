import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import * as i0 from "@angular/core";
import * as i1 from "../../core/auth/auth.service";
import * as i2 from "@angular/router";
const _c0 = () => ({ exact: true });
function DashboardLayoutComponent_Conditional_22_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "a", 6);
    i0.ɵɵlistener("click", function DashboardLayoutComponent_Conditional_22_Template_a_click_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.menuOpen = false); });
    i0.ɵɵtext(1, "Overview");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "a", 7);
    i0.ɵɵlistener("click", function DashboardLayoutComponent_Conditional_22_Template_a_click_2_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.menuOpen = false); });
    i0.ɵɵtext(3, "Tutors");
    i0.ɵɵelementEnd();
} }
function DashboardLayoutComponent_Conditional_23_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "a", 8);
    i0.ɵɵlistener("click", function DashboardLayoutComponent_Conditional_23_Template_a_click_0_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.menuOpen = false); });
    i0.ɵɵtext(1, "Overview");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "a", 9);
    i0.ɵɵlistener("click", function DashboardLayoutComponent_Conditional_23_Template_a_click_2_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.menuOpen = false); });
    i0.ɵɵtext(3, "My profile");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "a", 10);
    i0.ɵɵlistener("click", function DashboardLayoutComponent_Conditional_23_Template_a_click_4_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.menuOpen = false); });
    i0.ɵɵtext(5, "Subjects");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "a", 11);
    i0.ɵɵlistener("click", function DashboardLayoutComponent_Conditional_23_Template_a_click_6_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.menuOpen = false); });
    i0.ɵɵtext(7, "Qualifications");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "a", 12);
    i0.ɵɵlistener("click", function DashboardLayoutComponent_Conditional_23_Template_a_click_8_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.menuOpen = false); });
    i0.ɵɵtext(9, "Lesson options");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "a", 13);
    i0.ɵɵlistener("click", function DashboardLayoutComponent_Conditional_23_Template_a_click_10_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.menuOpen = false); });
    i0.ɵɵtext(11, "Profile status");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("routerLinkActiveOptions", i0.ɵɵpureFunction0(1, _c0));
} }
export class DashboardLayoutComponent {
    constructor(auth, router) {
        this.auth = auth;
        this.router = router;
        this.menuOpen = false;
    }
    get isAdmin() { return this.auth.hasAnyRole(['ADMIN', 'SUPER_ADMIN']); }
    logout() { this.auth.logout().subscribe({ next: () => this.router.navigateByUrl('/login'), error: () => this.router.navigateByUrl('/login') }); }
    static { this.ɵfac = function DashboardLayoutComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || DashboardLayoutComponent)(i0.ɵɵdirectiveInject(i1.AuthService), i0.ɵɵdirectiveInject(i2.Router)); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: DashboardLayoutComponent, selectors: [["app-dashboard-layout"]], decls: 31, vars: 9, consts: [[1, "dashboard-shell"], ["type", "button", "aria-label", "Toggle navigation", 1, "menu", 3, "click"], ["type", "button", 3, "click"], [1, "backdrop", 3, "click"], [1, "portal"], [1, "role"], ["routerLink", "/dashboard", "routerLinkActive", "active", 3, "click"], ["routerLink", "/tutors", "routerLinkActive", "active", 3, "click"], ["routerLink", "/tutor", "routerLinkActive", "active", 3, "click", "routerLinkActiveOptions"], ["routerLink", "/tutor/profile", "routerLinkActive", "active", 3, "click"], ["routerLink", "/tutor/subjects", "routerLinkActive", "active", 3, "click"], ["routerLink", "/tutor/qualifications", "routerLinkActive", "active", 3, "click"], ["routerLink", "/tutor/availability", "routerLinkActive", "active", 3, "click"], ["routerLink", "/tutor/status", "routerLinkActive", "active", 3, "click"]], template: function DashboardLayoutComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "header")(2, "button", 1);
            i0.ɵɵlistener("click", function DashboardLayoutComponent_Template_button_click_2_listener() { return ctx.menuOpen = !ctx.menuOpen; });
            i0.ɵɵtext(3, "\u2630");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "strong");
            i0.ɵɵtext(5, "Second Chance");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "div")(7, "span");
            i0.ɵɵtext(8);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "button", 2);
            i0.ɵɵlistener("click", function DashboardLayoutComponent_Template_button_click_9_listener() { return ctx.logout(); });
            i0.ɵɵtext(10, "Sign out");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(11, "div", 3);
            i0.ɵɵlistener("click", function DashboardLayoutComponent_Template_div_click_11_listener() { return ctx.menuOpen = false; });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "aside")(13, "div", 4)(14, "span");
            i0.ɵɵtext(15, "SC");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "div")(17, "strong");
            i0.ɵɵtext(18, "Second Chance");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "small");
            i0.ɵɵtext(20);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(21, "nav");
            i0.ɵɵtemplate(22, DashboardLayoutComponent_Conditional_22_Template, 4, 0)(23, DashboardLayoutComponent_Conditional_23_Template, 12, 2);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(24, "small", 5);
            i0.ɵɵtext(25, "Signed in as");
            i0.ɵɵelement(26, "br");
            i0.ɵɵelementStart(27, "strong");
            i0.ɵɵtext(28);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(29, "main");
            i0.ɵɵelement(30, "router-outlet");
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate(ctx.auth.user == null ? null : ctx.auth.user.displayName);
            i0.ɵɵadvance(3);
            i0.ɵɵclassProp("open", ctx.menuOpen);
            i0.ɵɵadvance();
            i0.ɵɵclassProp("open", ctx.menuOpen);
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate(ctx.isAdmin ? "Admin portal" : "Tutor portal");
            i0.ɵɵadvance();
            i0.ɵɵattribute("aria-label", ctx.isAdmin ? "Administrator navigation" : "Tutor navigation");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.isAdmin ? 22 : 23);
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.auth.user == null ? null : ctx.auth.user.roles == null ? null : ctx.auth.user.roles.join(" \u00B7 "));
        } }, dependencies: [RouterLink, RouterLinkActive, RouterOutlet], styles: [".dashboard-shell[_ngcontent-%COMP%] { min-height: 100vh; padding-left: 250px; background: #f3f6f8; }\nheader[_ngcontent-%COMP%] { position: fixed; inset: 0 0 auto 250px; z-index: 50; height: 68px; padding: 0 28px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #dce4ea; background: rgba(255,255,255,.96); }header[_ngcontent-%COMP%]    > strong[_ngcontent-%COMP%] { display:none }header[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] { display:flex; align-items:center; gap:14px }header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size:13px;font-weight:700 }header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { padding:8px 12px;border:1px solid #ccd8e1;border-radius:8px;background:#fff;color:#405166 }.menu[_ngcontent-%COMP%]{display:none}\naside[_ngcontent-%COMP%] { position:fixed; inset:0 auto 0 0; z-index:100; width:250px; padding:24px 18px; display:flex; flex-direction:column; color:#fff; background:#102b46; }.portal[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;padding:0 9px 30px;border-bottom:1px solid #31506b}.portal[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{width:42px;height:42px;display:grid;place-items:center;border-radius:10px;color:#102b46;background:#f29a51;font-weight:900}.portal[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .portal[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{display:block}.portal[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:#aec1d1;font-size:11px}nav[_ngcontent-%COMP%]{margin-top:24px;display:grid;gap:4px}nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{padding:12px 13px;border-radius:8px;color:#c7d5e0;font-size:13px;font-weight:700;text-decoration:none}nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, nav[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%]{color:#fff;background:#1f4768}.role[_ngcontent-%COMP%]{margin-top:auto;padding:14px;color:#9db2c3;border-top:1px solid #31506b;line-height:1.6}.role[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:#fff}.backdrop[_ngcontent-%COMP%]{display:none}main[_ngcontent-%COMP%]{padding:94px 28px 50px;max-width:1500px;margin:auto}\n@media(max-width:820px){.dashboard-shell[_ngcontent-%COMP%]{padding-left:0}header[_ngcontent-%COMP%]{left:0;padding:0 16px}header[_ngcontent-%COMP%] > strong[_ngcontent-%COMP%], .menu[_ngcontent-%COMP%]{display:block}.menu[_ngcontent-%COMP%]{font-size:20px}header[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:none}aside[_ngcontent-%COMP%]{transform:translateX(-100%);transition:.2s}aside.open[_ngcontent-%COMP%]{transform:translateX(0)}.backdrop[_ngcontent-%COMP%]{position:fixed;inset:0;z-index:90;display:block;visibility:hidden;opacity:0;background:rgba(5,20,33,.55);transition:.2s}.backdrop.open[_ngcontent-%COMP%]{visibility:visible;opacity:1}main[_ngcontent-%COMP%]{padding:88px 15px 40px}}"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(DashboardLayoutComponent, [{
        type: Component,
        args: [{ selector: 'app-dashboard-layout', standalone: true, imports: [RouterLink, RouterLinkActive, RouterOutlet], template: "<div class=\"dashboard-shell\">\n  <header><button type=\"button\" class=\"menu\" (click)=\"menuOpen = !menuOpen\" aria-label=\"Toggle navigation\">\u2630</button><strong>Second Chance</strong><div><span>{{ auth.user?.displayName }}</span><button type=\"button\" (click)=\"logout()\">Sign out</button></div></header>\n  <div class=\"backdrop\" [class.open]=\"menuOpen\" (click)=\"menuOpen = false\"></div>\n  <aside [class.open]=\"menuOpen\">\n    <div class=\"portal\"><span>SC</span><div><strong>Second Chance</strong><small>{{ isAdmin ? 'Admin portal' : 'Tutor portal' }}</small></div></div>\n    <nav [attr.aria-label]=\"isAdmin ? 'Administrator navigation' : 'Tutor navigation'\">\n      @if (isAdmin) {\n        <a routerLink=\"/dashboard\" routerLinkActive=\"active\" (click)=\"menuOpen = false\">Overview</a>\n        <a routerLink=\"/tutors\" routerLinkActive=\"active\" (click)=\"menuOpen = false\">Tutors</a>\n      } @else {\n        <a routerLink=\"/tutor\" [routerLinkActiveOptions]=\"{exact:true}\" routerLinkActive=\"active\" (click)=\"menuOpen = false\">Overview</a>\n        <a routerLink=\"/tutor/profile\" routerLinkActive=\"active\" (click)=\"menuOpen = false\">My profile</a>\n        <a routerLink=\"/tutor/subjects\" routerLinkActive=\"active\" (click)=\"menuOpen = false\">Subjects</a>\n        <a routerLink=\"/tutor/qualifications\" routerLinkActive=\"active\" (click)=\"menuOpen = false\">Qualifications</a>\n        <a routerLink=\"/tutor/availability\" routerLinkActive=\"active\" (click)=\"menuOpen = false\">Lesson options</a>\n        <a routerLink=\"/tutor/status\" routerLinkActive=\"active\" (click)=\"menuOpen = false\">Profile status</a>\n      }\n    </nav>\n    <small class=\"role\">Signed in as<br><strong>{{ auth.user?.roles?.join(' \u00B7 ') }}</strong></small>\n  </aside>\n  <main><router-outlet /></main>\n</div>\n", styles: [".dashboard-shell { min-height: 100vh; padding-left: 250px; background: #f3f6f8; }\nheader { position: fixed; inset: 0 0 auto 250px; z-index: 50; height: 68px; padding: 0 28px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #dce4ea; background: rgba(255,255,255,.96); }header > strong { display:none }header div { display:flex; align-items:center; gap:14px }header span { font-size:13px;font-weight:700 }header button { padding:8px 12px;border:1px solid #ccd8e1;border-radius:8px;background:#fff;color:#405166 }.menu{display:none}\naside { position:fixed; inset:0 auto 0 0; z-index:100; width:250px; padding:24px 18px; display:flex; flex-direction:column; color:#fff; background:#102b46; }.portal{display:flex;align-items:center;gap:10px;padding:0 9px 30px;border-bottom:1px solid #31506b}.portal>span{width:42px;height:42px;display:grid;place-items:center;border-radius:10px;color:#102b46;background:#f29a51;font-weight:900}.portal strong,.portal small{display:block}.portal small{color:#aec1d1;font-size:11px}nav{margin-top:24px;display:grid;gap:4px}nav a{padding:12px 13px;border-radius:8px;color:#c7d5e0;font-size:13px;font-weight:700;text-decoration:none}nav a:hover,nav a.active{color:#fff;background:#1f4768}.role{margin-top:auto;padding:14px;color:#9db2c3;border-top:1px solid #31506b;line-height:1.6}.role strong{color:#fff}.backdrop{display:none}main{padding:94px 28px 50px;max-width:1500px;margin:auto}\n@media(max-width:820px){.dashboard-shell{padding-left:0}header{left:0;padding:0 16px}header>strong,.menu{display:block}.menu{font-size:20px}header div span{display:none}aside{transform:translateX(-100%);transition:.2s}aside.open{transform:translateX(0)}.backdrop{position:fixed;inset:0;z-index:90;display:block;visibility:hidden;opacity:0;background:rgba(5,20,33,.55);transition:.2s}.backdrop.open{visibility:visible;opacity:1}main{padding:88px 15px 40px}}\n"] }]
    }], () => [{ type: i1.AuthService }, { type: i2.Router }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(DashboardLayoutComponent, { className: "DashboardLayoutComponent", filePath: "src/app/layout/dashboard-layout/dashboard-layout.component.ts", lineNumber: 6 }); })();
//# sourceMappingURL=dashboard-layout.component.js.map