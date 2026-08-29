import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
export class ContactformComponent {
    name = '';
    email = '';
    location = '';
    message = '';
    sendWhatsApp() {
        const phone = "27692047185"; // your number
        const text = `Hello, my name is ${this.name}
Email: ${this.email}
Location: ${this.location}

Message:
${this.message}`;
        const encodedText = encodeURIComponent(text);
        const url = `https://wa.me/${phone}?text=${encodedText}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    }
    static ɵfac = function ContactformComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ContactformComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ContactformComponent, selectors: [["app-contactform"]], decls: 41, vars: 5, consts: [["contactForm", "ngForm"], ["id", "contact", "aria-labelledby", "contact-title", 1, "contact-section"], [1, "contact-layout"], [1, "contact-copy"], ["id", "contact-title"], [1, "contact-note"], ["aria-hidden", "true", 1, "fa-brands", "fa-whatsapp"], [3, "ngSubmit"], [1, "field"], ["for", "contact-name"], ["id", "contact-name", "type", "text", "placeholder", "Your full name", "name", "name", "required", "", 3, "ngModelChange", "ngModel"], ["for", "contact-email"], ["id", "contact-email", "type", "email", "placeholder", "you@example.com", "name", "email", "required", "", "email", "", 3, "ngModelChange", "ngModel"], ["for", "contact-location"], ["id", "contact-location", "type", "text", "placeholder", "Town or province", "name", "location", 3, "ngModelChange", "ngModel"], ["for", "contact-message"], ["id", "contact-message", "placeholder", "How can we help?", "rows", "5", "name", "message", "required", "", 3, "ngModelChange", "ngModel"], ["type", "submit", 3, "disabled"], [1, "privacy-note"]], template: function ContactformComponent_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "section", 1)(1, "div", 2)(2, "div", 3)(3, "span");
            i0.ɵɵtext(4, "Contact us");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "h2", 4);
            i0.ɵɵtext(6, "How can we help?");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "p");
            i0.ɵɵtext(8, " Complete the form and we will prepare your message in WhatsApp. You can review it before choosing to send it. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "div", 5);
            i0.ɵɵelement(10, "i", 6);
            i0.ɵɵelementStart(11, "div")(12, "strong");
            i0.ɵɵtext(13, "WhatsApp enquiry");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "small");
            i0.ɵɵtext(15, "This form does not send automatically.");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(16, "form", 7, 0);
            i0.ɵɵlistener("ngSubmit", function ContactformComponent_Template_form_ngSubmit_16_listener() { i0.ɵɵrestoreView(_r1); return i0.ɵɵresetView(ctx.sendWhatsApp()); });
            i0.ɵɵelementStart(18, "div", 8)(19, "label", 9);
            i0.ɵɵtext(20, "Full name");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "input", 10);
            i0.ɵɵtwoWayListener("ngModelChange", function ContactformComponent_Template_input_ngModelChange_21_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.name, $event) || (ctx.name = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(22, "div", 8)(23, "label", 11);
            i0.ɵɵtext(24, "Email address");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(25, "input", 12);
            i0.ɵɵtwoWayListener("ngModelChange", function ContactformComponent_Template_input_ngModelChange_25_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.email, $event) || (ctx.email = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(26, "div", 8)(27, "label", 13);
            i0.ɵɵtext(28, "Location ");
            i0.ɵɵelementStart(29, "span");
            i0.ɵɵtext(30, "(optional)");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(31, "input", 14);
            i0.ɵɵtwoWayListener("ngModelChange", function ContactformComponent_Template_input_ngModelChange_31_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.location, $event) || (ctx.location = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(32, "div", 8)(33, "label", 15);
            i0.ɵɵtext(34, "Message");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(35, "textarea", 16);
            i0.ɵɵtwoWayListener("ngModelChange", function ContactformComponent_Template_textarea_ngModelChange_35_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.message, $event) || (ctx.message = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(36, "button", 17);
            i0.ɵɵelement(37, "i", 6);
            i0.ɵɵtext(38, " Continue to WhatsApp ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(39, "p", 18);
            i0.ɵɵtext(40, " Your details stay in your browser and are used only to prepare the WhatsApp message. ");
            i0.ɵɵelementEnd()()()();
        } if (rf & 2) {
            const contactForm_r2 = i0.ɵɵreference(17);
            i0.ɵɵadvance(21);
            i0.ɵɵtwoWayProperty("ngModel", ctx.name);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.email);
            i0.ɵɵadvance(6);
            i0.ɵɵtwoWayProperty("ngModel", ctx.location);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.message);
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", contactForm_r2.invalid);
        } }, dependencies: [FormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.EmailValidator, i1.NgModel, i1.NgForm, CommonModule], styles: [".contact-section[_ngcontent-%COMP%] {\n  padding: var(--section-space) 0;\n  scroll-margin-top: 92px;\n  background: var(--color-background);\n}\n\n.contact-layout[_ngcontent-%COMP%] {\n  width: min(calc(100% - var(--layout-gutter)), var(--content-width));\n  margin: 0 auto;\n  display: grid;\n  grid-template-columns: minmax(0, 0.85fr) minmax(360px, 1.15fr);\n  align-items: center;\n  gap: 70px;\n}\n\n.contact-copy[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  color: var(--color-accent);\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 1.6px;\n  text-transform: uppercase;\n}\n\n.contact-copy[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 8px 0 14px;\n  color: var(--color-navy);\n  font-size: clamp(30px, 4vw, 42px);\n}\n\n.contact-copy[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] {\n  margin: 0 0 28px;\n  color: var(--color-muted);\n  line-height: 1.75;\n}\n\n.contact-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n\n.contact-note[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  color: #ffffff;\n  background: #25d366;\n  font-size: 23px;\n}\n\n.contact-note[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \n.contact-note[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n}\n\n.contact-note[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-navy);\n  font-size: 14px;\n}\n\n.contact-note[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  margin-top: 3px;\n  color: var(--color-muted);\n}\n\nform[_ngcontent-%COMP%] {\n  padding: 32px;\n  display: grid;\n  gap: 18px;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-card);\n  background: #ffffff;\n  box-shadow: var(--shadow-card);\n}\n\n.field[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 7px;\n}\n\nlabel[_ngcontent-%COMP%] {\n  color: var(--color-navy);\n  font-size: 13px;\n  font-weight: 700;\n}\n\nlabel[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  font-weight: 500;\n}\n\ninput[_ngcontent-%COMP%], \ntextarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 13px 14px;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-small);\n  color: var(--color-text);\n  background: #fbfdff;\n  font-size: 14px;\n  resize: vertical;\n}\n\ninput[_ngcontent-%COMP%] {\n  min-height: var(--control-height);\n}\n\ninput[_ngcontent-%COMP%]:focus, \ntextarea[_ngcontent-%COMP%]:focus {\n  border-color: var(--color-primary);\n  background: #ffffff;\n}\n\nform[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  min-height: var(--control-height);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 9px;\n  border: 0;\n  border-radius: var(--radius-small);\n  color: #ffffff;\n  background: #1fa855;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background 0.2s ease, transform 0.2s ease;\n}\n\nform[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #178b46;\n  transform: translateY(-2px);\n}\n\nform[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  color: #7d8d9d;\n  background: #dfe6ec;\n  cursor: not-allowed;\n}\n\n.privacy-note[_ngcontent-%COMP%] {\n  margin: -4px 0 0;\n  color: var(--color-muted);\n  font-size: 11px;\n  line-height: 1.6;\n  text-align: center;\n}\n\n@media (max-width: 820px) {\n  .contact-section[_ngcontent-%COMP%] {\n    padding: var(--section-space-mobile) 0;\n  }\n\n  .contact-layout[_ngcontent-%COMP%] {\n    width: min(calc(100% - var(--layout-gutter-mobile)), var(--content-width));\n    grid-template-columns: 1fr;\n    gap: 36px;\n  }\n\n  form[_ngcontent-%COMP%] {\n    padding: 24px;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ContactformComponent, [{
        type: Component,
        args: [{ selector: 'app-contactform', imports: [FormsModule, CommonModule], template: "<section id=\"contact\" class=\"contact-section\" aria-labelledby=\"contact-title\">\n  <div class=\"contact-layout\">\n    <div class=\"contact-copy\">\n      <span>Contact us</span>\n      <h2 id=\"contact-title\">How can we help?</h2>\n      <p>\n        Complete the form and we will prepare your message in WhatsApp. You can\n        review it before choosing to send it.\n      </p>\n\n      <div class=\"contact-note\">\n        <i class=\"fa-brands fa-whatsapp\" aria-hidden=\"true\"></i>\n        <div>\n          <strong>WhatsApp enquiry</strong>\n          <small>This form does not send automatically.</small>\n        </div>\n      </div>\n    </div>\n\n    <form #contactForm=\"ngForm\" (ngSubmit)=\"sendWhatsApp()\">\n      <div class=\"field\">\n        <label for=\"contact-name\">Full name</label>\n        <input id=\"contact-name\" type=\"text\" placeholder=\"Your full name\" [(ngModel)]=\"name\" name=\"name\" required>\n      </div>\n\n      <div class=\"field\">\n        <label for=\"contact-email\">Email address</label>\n        <input id=\"contact-email\" type=\"email\" placeholder=\"you@example.com\" [(ngModel)]=\"email\" name=\"email\" required email>\n      </div>\n\n      <div class=\"field\">\n        <label for=\"contact-location\">Location <span>(optional)</span></label>\n        <input id=\"contact-location\" type=\"text\" placeholder=\"Town or province\" [(ngModel)]=\"location\" name=\"location\">\n      </div>\n\n      <div class=\"field\">\n        <label for=\"contact-message\">Message</label>\n        <textarea id=\"contact-message\" placeholder=\"How can we help?\" rows=\"5\" [(ngModel)]=\"message\" name=\"message\" required></textarea>\n      </div>\n\n      <button type=\"submit\" [disabled]=\"contactForm.invalid\">\n        <i class=\"fa-brands fa-whatsapp\" aria-hidden=\"true\"></i>\n        Continue to WhatsApp\n      </button>\n\n      <p class=\"privacy-note\">\n        Your details stay in your browser and are used only to prepare the WhatsApp message.\n      </p>\n    </form>\n  </div>\n</section>\n", styles: [".contact-section {\n  padding: var(--section-space) 0;\n  scroll-margin-top: 92px;\n  background: var(--color-background);\n}\n\n.contact-layout {\n  width: min(calc(100% - var(--layout-gutter)), var(--content-width));\n  margin: 0 auto;\n  display: grid;\n  grid-template-columns: minmax(0, 0.85fr) minmax(360px, 1.15fr);\n  align-items: center;\n  gap: 70px;\n}\n\n.contact-copy > span {\n  color: var(--color-accent);\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 1.6px;\n  text-transform: uppercase;\n}\n\n.contact-copy h2 {\n  margin: 8px 0 14px;\n  color: var(--color-navy);\n  font-size: clamp(30px, 4vw, 42px);\n}\n\n.contact-copy > p {\n  margin: 0 0 28px;\n  color: var(--color-muted);\n  line-height: 1.75;\n}\n\n.contact-note {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n\n.contact-note > i {\n  width: 48px;\n  height: 48px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  color: #ffffff;\n  background: #25d366;\n  font-size: 23px;\n}\n\n.contact-note strong,\n.contact-note small {\n  display: block;\n}\n\n.contact-note strong {\n  color: var(--color-navy);\n  font-size: 14px;\n}\n\n.contact-note small {\n  margin-top: 3px;\n  color: var(--color-muted);\n}\n\nform {\n  padding: 32px;\n  display: grid;\n  gap: 18px;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-card);\n  background: #ffffff;\n  box-shadow: var(--shadow-card);\n}\n\n.field {\n  display: grid;\n  gap: 7px;\n}\n\nlabel {\n  color: var(--color-navy);\n  font-size: 13px;\n  font-weight: 700;\n}\n\nlabel span {\n  color: var(--color-muted);\n  font-weight: 500;\n}\n\ninput,\ntextarea {\n  width: 100%;\n  padding: 13px 14px;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-small);\n  color: var(--color-text);\n  background: #fbfdff;\n  font-size: 14px;\n  resize: vertical;\n}\n\ninput {\n  min-height: var(--control-height);\n}\n\ninput:focus,\ntextarea:focus {\n  border-color: var(--color-primary);\n  background: #ffffff;\n}\n\nform button {\n  min-height: var(--control-height);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 9px;\n  border: 0;\n  border-radius: var(--radius-small);\n  color: #ffffff;\n  background: #1fa855;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background 0.2s ease, transform 0.2s ease;\n}\n\nform button:hover:not(:disabled) {\n  background: #178b46;\n  transform: translateY(-2px);\n}\n\nform button:disabled {\n  color: #7d8d9d;\n  background: #dfe6ec;\n  cursor: not-allowed;\n}\n\n.privacy-note {\n  margin: -4px 0 0;\n  color: var(--color-muted);\n  font-size: 11px;\n  line-height: 1.6;\n  text-align: center;\n}\n\n@media (max-width: 820px) {\n  .contact-section {\n    padding: var(--section-space-mobile) 0;\n  }\n\n  .contact-layout {\n    width: min(calc(100% - var(--layout-gutter-mobile)), var(--content-width));\n    grid-template-columns: 1fr;\n    gap: 36px;\n  }\n\n  form {\n    padding: 24px;\n  }\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ContactformComponent, { className: "ContactformComponent", filePath: "src/app/components/contactform/contactform.component.ts", lineNumber: 10 }); })();
