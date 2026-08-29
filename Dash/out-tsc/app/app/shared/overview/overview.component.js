import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import * as i0 from "@angular/core";
import * as i1 from "../../core/auth/auth.service";
import * as i2 from "../../core/services/tutor-api.service";
function OverviewComponent_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 1)(1, "a", 2)(2, "strong");
    i0.ɵɵtext(3, "Tutor management");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "span");
    i0.ɵɵtext(5, "Review submitted profiles, request changes, approve and publish.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "b");
    i0.ɵɵtext(7, "Open tutor queue \u2192");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "article")(9, "strong");
    i0.ɵɵtext(10, "Server-side authorization");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "span");
    i0.ɵɵtext(12, "All management actions are checked by the PHP API and recorded in the audit log.");
    i0.ɵɵelementEnd()()();
} }
function OverviewComponent_Conditional_8_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 5)(1, "strong");
    i0.ɵɵtext(2, "Changes requested");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.profile.reviewFeedback);
} }
function OverviewComponent_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 3)(1, "div")(2, "span");
    i0.ɵɵtext(3, "Profile status");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "div")(7, "span");
    i0.ɵɵtext(8, "Profile completion");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "strong");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(11, "progress", 4);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(12, OverviewComponent_Conditional_8_Conditional_12_Template, 5, 1, "div", 5);
    i0.ɵɵelementStart(13, "div", 1)(14, "a", 6)(15, "strong");
    i0.ɵɵtext(16, "My profile");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "span");
    i0.ɵɵtext(18, "Update your biography, lesson options, contact details and more.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "b");
    i0.ɵɵtext(20, "Edit profile \u2192");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(21, "a", 7)(22, "strong");
    i0.ɵɵtext(23, "Profile status");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "span");
    i0.ɵɵtext(25, "Review completion and submit the profile for administrator review.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "b");
    i0.ɵɵtext(27, "View status \u2192");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵattribute("data-status", ctx_r0.profile.verificationStatus);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.profile.verificationStatus.replace("_", " "));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1("", ctx_r0.profile.completionPercentage, "%");
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.profile.completionPercentage);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.profile.reviewFeedback ? 12 : -1);
} }
export class OverviewComponent {
    constructor(auth, api) {
        this.auth = auth;
        this.api = api;
        this.profile = null;
    }
    get isAdmin() { return this.auth.hasAnyRole(['ADMIN', 'SUPER_ADMIN']); }
    ngOnInit() { if (!this.isAdmin)
        this.api.getProfile().subscribe({ next: profile => this.profile = profile }); }
    static { this.ɵfac = function OverviewComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || OverviewComponent)(i0.ɵɵdirectiveInject(i1.AuthService), i0.ɵɵdirectiveInject(i2.TutorApiService)); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: OverviewComponent, selectors: [["app-overview"]], decls: 9, vars: 4, consts: [[1, "page-title"], [1, "overview-grid"], ["routerLink", "/tutors"], [1, "status-card"], ["max", "100", 3, "value"], [1, "feedback"], ["routerLink", "/tutor/profile"], ["routerLink", "/tutor/status"]], template: function OverviewComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "span");
            i0.ɵɵtext(2);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "h1");
            i0.ɵɵtext(4);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p");
            i0.ɵɵtext(6);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(7, OverviewComponent_Conditional_7_Template, 13, 0, "div", 1)(8, OverviewComponent_Conditional_8_Template, 28, 5);
        } if (rf & 2) {
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.isAdmin ? "Administration" : "Tutor account");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1("Welcome, ", ctx.auth.user == null ? null : ctx.auth.user.displayName, "");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.isAdmin ? "Review tutor submissions and control which profiles are published." : "Keep your tutor profile accurate and submit it when it is ready for review.");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.isAdmin ? 7 : ctx.profile ? 8 : -1);
        } }, dependencies: [RouterLink], styles: [".page-title[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#c45b13;font-size:11px;font-weight:900;letter-spacing:1.3px;text-transform:uppercase}.page-title[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:6px 0;color:#102b46;font-size:clamp(30px,4vw,44px)}.page-title[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{max-width:720px;color:#657285;line-height:1.65}.overview-grid[_ngcontent-%COMP%]{margin-top:28px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}.overview-grid[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], .overview-grid[_ngcontent-%COMP%]   article[_ngcontent-%COMP%], .status-card[_ngcontent-%COMP%], .feedback[_ngcontent-%COMP%]{padding:24px;border:1px solid #d8e2e9;border-radius:14px;background:#fff;box-shadow:0 10px 28px rgba(16,43,70,.06)}.overview-grid[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{display:grid;gap:8px;color:inherit;text-decoration:none}.overview-grid[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:#102b46;font-size:19px}.overview-grid[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#657285;line-height:1.6}.overview-grid[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{margin-top:12px;color:#0b5f93;font-size:12px}.status-card[_ngcontent-%COMP%]{margin-top:28px;display:grid;grid-template-columns:repeat(2,1fr);gap:28px}.status-card[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .status-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block}.status-card[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#657285;font-size:12px}.status-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{margin:7px 0;color:#102b46;font-size:22px}.status-card[_ngcontent-%COMP%]   progress[_ngcontent-%COMP%]{width:100%;accent-color:#0b5f93}.feedback[_ngcontent-%COMP%]{margin-top:18px;border-left:4px solid #e08135}.feedback[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin-bottom:0;color:#5d6879}.feedback[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:#8a3a12}@media(max-width:650px){.overview-grid[_ngcontent-%COMP%], .status-card[_ngcontent-%COMP%]{grid-template-columns:1fr}}"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(OverviewComponent, [{
        type: Component,
        args: [{ selector: 'app-overview', standalone: true, imports: [RouterLink], template: "<section class=\"page-title\"><span>{{ isAdmin ? 'Administration' : 'Tutor account' }}</span><h1>Welcome, {{ auth.user?.displayName }}</h1><p>{{ isAdmin ? 'Review tutor submissions and control which profiles are published.' : 'Keep your tutor profile accurate and submit it when it is ready for review.' }}</p></section>\n@if (isAdmin) {\n  <div class=\"overview-grid\"><a routerLink=\"/tutors\"><strong>Tutor management</strong><span>Review submitted profiles, request changes, approve and publish.</span><b>Open tutor queue \u2192</b></a><article><strong>Server-side authorization</strong><span>All management actions are checked by the PHP API and recorded in the audit log.</span></article></div>\n} @else if (profile) {\n  <div class=\"status-card\"><div><span>Profile status</span><strong [attr.data-status]=\"profile.verificationStatus\">{{ profile.verificationStatus.replace('_', ' ') }}</strong></div><div><span>Profile completion</span><strong>{{ profile.completionPercentage }}%</strong><progress max=\"100\" [value]=\"profile.completionPercentage\"></progress></div></div>\n  @if (profile.reviewFeedback) { <div class=\"feedback\"><strong>Changes requested</strong><p>{{ profile.reviewFeedback }}</p></div> }\n  <div class=\"overview-grid\"><a routerLink=\"/tutor/profile\"><strong>My profile</strong><span>Update your biography, lesson options, contact details and more.</span><b>Edit profile \u2192</b></a><a routerLink=\"/tutor/status\"><strong>Profile status</strong><span>Review completion and submit the profile for administrator review.</span><b>View status \u2192</b></a></div>\n}\n", styles: [".page-title span{color:#c45b13;font-size:11px;font-weight:900;letter-spacing:1.3px;text-transform:uppercase}.page-title h1{margin:6px 0;color:#102b46;font-size:clamp(30px,4vw,44px)}.page-title p{max-width:720px;color:#657285;line-height:1.65}.overview-grid{margin-top:28px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}.overview-grid a,.overview-grid article,.status-card,.feedback{padding:24px;border:1px solid #d8e2e9;border-radius:14px;background:#fff;box-shadow:0 10px 28px rgba(16,43,70,.06)}.overview-grid a{display:grid;gap:8px;color:inherit;text-decoration:none}.overview-grid strong{color:#102b46;font-size:19px}.overview-grid span{color:#657285;line-height:1.6}.overview-grid b{margin-top:12px;color:#0b5f93;font-size:12px}.status-card{margin-top:28px;display:grid;grid-template-columns:repeat(2,1fr);gap:28px}.status-card span,.status-card strong{display:block}.status-card span{color:#657285;font-size:12px}.status-card strong{margin:7px 0;color:#102b46;font-size:22px}.status-card progress{width:100%;accent-color:#0b5f93}.feedback{margin-top:18px;border-left:4px solid #e08135}.feedback p{margin-bottom:0;color:#5d6879}.feedback strong{color:#8a3a12}@media(max-width:650px){.overview-grid,.status-card{grid-template-columns:1fr}}\n"] }]
    }], () => [{ type: i1.AuthService }, { type: i2.TutorApiService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(OverviewComponent, { className: "OverviewComponent", filePath: "src/app/shared/overview/overview.component.ts", lineNumber: 8 }); })();
//# sourceMappingURL=overview.component.js.map