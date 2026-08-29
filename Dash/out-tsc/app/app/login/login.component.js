import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../core/auth/auth.service";
import * as i2 from "@angular/router";
import * as i3 from "@angular/forms";
function LoginComponent_Conditional_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.errorMessage);
} }
export class LoginComponent {
    constructor(auth, router) {
        this.auth = auth;
        this.router = router;
        this.fb = inject(FormBuilder);
        this.loading = false;
        this.errorMessage = '';
        this.form = this.fb.nonNullable.group({ email: ['', [Validators.required, Validators.email]], password: ['', Validators.required] });
    }
    submit() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        this.loading = true;
        this.errorMessage = '';
        this.auth.login(this.form.controls.email.value, this.form.controls.password.value).pipe(finalize(() => this.loading = false)).subscribe({
            next: user => this.router.navigateByUrl(user.roles.some(role => role === 'ADMIN' || role === 'SUPER_ADMIN') ? '/dashboard' : '/tutor'),
            error: () => this.errorMessage = 'The email or password is incorrect.'
        });
    }
    static { this.ɵfac = function LoginComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || LoginComponent)(i0.ɵɵdirectiveInject(i1.AuthService), i0.ɵɵdirectiveInject(i2.Router)); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: LoginComponent, selectors: [["app-login"]], decls: 35, vars: 4, consts: [[1, "login-page"], [1, "login-panel"], [1, "brand"], [1, "eyebrow"], [1, "intro"], [3, "ngSubmit", "formGroup"], ["type", "email", "formControlName", "email", "autocomplete", "username"], ["type", "password", "formControlName", "password", "autocomplete", "current-password"], ["role", "alert", 1, "error"], ["type", "submit", 3, "disabled"], [1, "privacy"]], template: function LoginComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main", 0)(1, "section", 1)(2, "div", 2)(3, "span");
            i0.ɵɵtext(4, "SC");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "div")(6, "strong");
            i0.ɵɵtext(7, "Second Chance");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "small");
            i0.ɵɵtext(9, "Management portal");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(10, "p", 3);
            i0.ɵɵtext(11, "Secure access");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "h1");
            i0.ɵɵtext(13, "Welcome back");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "p", 4);
            i0.ɵɵtext(15, "Sign in to manage tutor profiles or update your own tutor information.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "form", 5);
            i0.ɵɵlistener("ngSubmit", function LoginComponent_Template_form_ngSubmit_16_listener() { return ctx.submit(); });
            i0.ɵɵelementStart(17, "label")(18, "span");
            i0.ɵɵtext(19, "Email address");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(20, "input", 6);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "label")(22, "span");
            i0.ɵɵtext(23, "Password");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(24, "input", 7);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(25, LoginComponent_Conditional_25_Template, 2, 1, "p", 8);
            i0.ɵɵelementStart(26, "button", 9);
            i0.ɵɵtext(27);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(28, "small", 10);
            i0.ɵɵtext(29, "Your session is stored in a secure HttpOnly cookie. This dashboard does not store the session token in browser storage.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(30, "aside")(31, "p");
            i0.ɵɵtext(32, "\u201CEducation is the most powerful weapon which you can use to change the world.\u201D");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(33, "span");
            i0.ɵɵtext(34, "\u2014 Nelson Mandela");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(16);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(9);
            i0.ɵɵconditional(ctx.errorMessage ? 25 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.loading);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.loading ? "Signing in\u2026" : "Sign in");
        } }, dependencies: [ReactiveFormsModule, i3.ɵNgNoValidate, i3.DefaultValueAccessor, i3.NgControlStatus, i3.NgControlStatusGroup, i3.FormGroupDirective, i3.FormControlName], styles: [".login-page[_ngcontent-%COMP%] { min-height: 100vh; display: grid; grid-template-columns: minmax(340px, 560px) 1fr; background: #f2f6f9; }\n.login-panel[_ngcontent-%COMP%] { padding: clamp(34px, 7vw, 82px); display: flex; flex-direction: column; justify-content: center; background: #fff; }\n.brand[_ngcontent-%COMP%] { margin-bottom: 60px; display: flex; align-items: center; gap: 12px; }.brand[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { width: 48px; height: 48px; display: grid; place-items: center; border-radius: 12px; color: #fff; background: #102b46; font-weight: 900; }.brand[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .brand[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { display: block; }.brand[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color: #6b7788; }\n.eyebrow[_ngcontent-%COMP%] { margin: 0; color: #d36516; font-size: 11px; font-weight: 900; letter-spacing: 1.4px; text-transform: uppercase; }h1[_ngcontent-%COMP%] { margin: 6px 0 9px; color: #102b46; font-size: 42px; }.intro[_ngcontent-%COMP%] { margin: 0 0 28px; color: #657285; line-height: 1.7; }\nform[_ngcontent-%COMP%] { display: grid; gap: 16px; }label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { margin-bottom: 7px; display: block; color: #25384b; font-size: 12px; font-weight: 800; }input[_ngcontent-%COMP%] { width: 100%; min-height: 50px; padding: 12px 14px; border: 1px solid #ced9e2; border-radius: 9px; }button[_ngcontent-%COMP%] { min-height: 50px; border: 0; border-radius: 9px; color: #fff; background: #0b5f93; font-weight: 800; }.error[_ngcontent-%COMP%] { color: #9c3026; }.privacy[_ngcontent-%COMP%] { margin-top: 20px; color: #788494; line-height: 1.5; }\naside[_ngcontent-%COMP%] { padding: 70px; display: flex; flex-direction: column; justify-content: end; color: #fff; background: linear-gradient(145deg, #102b46, #0b5f93); }aside[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { max-width: 620px; margin: 0 0 15px; font-size: clamp(24px,4vw,44px); line-height: 1.25; }aside[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { color: #f0a566; }\n@media(max-width:800px){.login-page[_ngcontent-%COMP%]{grid-template-columns:1fr}.login-panel[_ngcontent-%COMP%]{min-height:100vh}.brand[_ngcontent-%COMP%]{margin-bottom:40px}aside[_ngcontent-%COMP%]{display:none}}"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(LoginComponent, [{
        type: Component,
        args: [{ selector: 'app-login', standalone: true, imports: [ReactiveFormsModule], template: "<main class=\"login-page\">\n  <section class=\"login-panel\">\n    <div class=\"brand\"><span>SC</span><div><strong>Second Chance</strong><small>Management portal</small></div></div>\n    <p class=\"eyebrow\">Secure access</p><h1>Welcome back</h1><p class=\"intro\">Sign in to manage tutor profiles or update your own tutor information.</p>\n    <form [formGroup]=\"form\" (ngSubmit)=\"submit()\">\n      <label><span>Email address</span><input type=\"email\" formControlName=\"email\" autocomplete=\"username\"></label>\n      <label><span>Password</span><input type=\"password\" formControlName=\"password\" autocomplete=\"current-password\"></label>\n      @if (errorMessage) { <p class=\"error\" role=\"alert\">{{ errorMessage }}</p> }\n      <button type=\"submit\" [disabled]=\"loading\">{{ loading ? 'Signing in\u2026' : 'Sign in' }}</button>\n    </form>\n    <small class=\"privacy\">Your session is stored in a secure HttpOnly cookie. This dashboard does not store the session token in browser storage.</small>\n  </section>\n  <aside><p>\u201CEducation is the most powerful weapon which you can use to change the world.\u201D</p><span>\u2014 Nelson Mandela</span></aside>\n</main>\n", styles: [".login-page { min-height: 100vh; display: grid; grid-template-columns: minmax(340px, 560px) 1fr; background: #f2f6f9; }\n.login-panel { padding: clamp(34px, 7vw, 82px); display: flex; flex-direction: column; justify-content: center; background: #fff; }\n.brand { margin-bottom: 60px; display: flex; align-items: center; gap: 12px; }.brand > span { width: 48px; height: 48px; display: grid; place-items: center; border-radius: 12px; color: #fff; background: #102b46; font-weight: 900; }.brand strong,.brand small { display: block; }.brand small { color: #6b7788; }\n.eyebrow { margin: 0; color: #d36516; font-size: 11px; font-weight: 900; letter-spacing: 1.4px; text-transform: uppercase; }h1 { margin: 6px 0 9px; color: #102b46; font-size: 42px; }.intro { margin: 0 0 28px; color: #657285; line-height: 1.7; }\nform { display: grid; gap: 16px; }label span { margin-bottom: 7px; display: block; color: #25384b; font-size: 12px; font-weight: 800; }input { width: 100%; min-height: 50px; padding: 12px 14px; border: 1px solid #ced9e2; border-radius: 9px; }button { min-height: 50px; border: 0; border-radius: 9px; color: #fff; background: #0b5f93; font-weight: 800; }.error { color: #9c3026; }.privacy { margin-top: 20px; color: #788494; line-height: 1.5; }\naside { padding: 70px; display: flex; flex-direction: column; justify-content: end; color: #fff; background: linear-gradient(145deg, #102b46, #0b5f93); }aside p { max-width: 620px; margin: 0 0 15px; font-size: clamp(24px,4vw,44px); line-height: 1.25; }aside span { color: #f0a566; }\n@media(max-width:800px){.login-page{grid-template-columns:1fr}.login-panel{min-height:100vh}.brand{margin-bottom:40px}aside{display:none}}\n"] }]
    }], () => [{ type: i1.AuthService }, { type: i2.Router }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src/app/login/login.component.ts", lineNumber: 8 }); })();
//# sourceMappingURL=login.component.js.map