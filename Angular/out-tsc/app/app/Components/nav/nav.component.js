import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import * as i0 from "@angular/core";
const _c0 = () => ({ exact: true });
function NavComponent_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "i", 5);
} }
function NavComponent_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "i", 6);
} }
export class NavComponent {
    sidebarOpen = false;
    openLSide() {
        this.sidebarOpen = true;
    }
    toggleLSide() {
        this.sidebarOpen = !this.sidebarOpen;
    }
    closeLSide() {
        this.sidebarOpen = false;
    }
    closeOnEscape() {
        this.closeLSide();
    }
    closeOnDesktopResize() {
        if (window.innerWidth >= 900) {
            this.closeLSide();
        }
    }
    static ɵfac = function NavComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || NavComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: NavComponent, selectors: [["app-nav"]], hostBindings: function NavComponent_HostBindings(rf, ctx) { if (rf & 1) {
            i0.ɵɵlistener("keydown.escape", function NavComponent_keydown_escape_HostBindingHandler() { return ctx.closeOnEscape(); }, false, i0.ɵɵresolveDocument)("resize", function NavComponent_resize_HostBindingHandler() { return ctx.closeOnDesktopResize(); }, false, i0.ɵɵresolveWindow);
        } }, decls: 30, vars: 12, consts: [[1, "site-header"], [1, "nav-container"], ["routerLink", "/", "aria-label", "Second Chance Directory home", 1, "brand"], ["src", "/assets/secondchance.png", "alt", "Second Chance Directory"], ["type", "button", "aria-controls", "mobile-navigation", 1, "menu-button", 3, "click"], ["aria-hidden", "true", 1, "fa-solid", "fa-xmark"], ["aria-hidden", "true", 1, "fa-solid", "fa-bars"], ["aria-label", "Main navigation", 1, "desktop-nav"], ["routerLink", "/", "routerLinkActive", "active", 3, "routerLinkActiveOptions"], ["routerLink", "/learning-centres", "routerLinkActive", "active"], ["routerLink", "/subjects", "routerLinkActive", "active"], ["routerLink", "/tutors", "routerLinkActive", "active"], ["routerLink", "/", "fragment", "contact", 1, "contact-link"], [1, "mobile-backdrop", 3, "click"], ["id", "mobile-navigation", "aria-label", "Mobile navigation", 1, "mobile-nav"], ["routerLink", "/", "routerLinkActive", "active", 3, "click", "routerLinkActiveOptions"], ["routerLink", "/learning-centres", "routerLinkActive", "active", 3, "click"], ["routerLink", "/subjects", "routerLinkActive", "active", 3, "click"], ["routerLink", "/tutors", "routerLinkActive", "active", 3, "click"], ["routerLink", "/", "fragment", "contact", 3, "click"]], template: function NavComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "header", 0)(1, "div", 1)(2, "a", 2);
            i0.ɵɵelement(3, "img", 3);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "button", 4);
            i0.ɵɵlistener("click", function NavComponent_Template_button_click_4_listener() { return ctx.toggleLSide(); });
            i0.ɵɵtemplate(5, NavComponent_Conditional_5_Template, 1, 0, "i", 5)(6, NavComponent_Conditional_6_Template, 1, 0, "i", 6);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "nav", 7)(8, "a", 8);
            i0.ɵɵtext(9, "Home");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "a", 9);
            i0.ɵɵtext(11, "Learning Centres");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "a", 10);
            i0.ɵɵtext(13, "Exam Papers");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "a", 11);
            i0.ɵɵtext(15, "Tutors");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "a", 12);
            i0.ɵɵtext(17, "Contact");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(18, "div", 13);
            i0.ɵɵlistener("click", function NavComponent_Template_div_click_18_listener() { return ctx.closeLSide(); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "nav", 14)(20, "a", 15);
            i0.ɵɵlistener("click", function NavComponent_Template_a_click_20_listener() { return ctx.closeLSide(); });
            i0.ɵɵtext(21, "Home");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(22, "a", 16);
            i0.ɵɵlistener("click", function NavComponent_Template_a_click_22_listener() { return ctx.closeLSide(); });
            i0.ɵɵtext(23, "Learning Centres");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(24, "a", 17);
            i0.ɵɵlistener("click", function NavComponent_Template_a_click_24_listener() { return ctx.closeLSide(); });
            i0.ɵɵtext(25, "Exam Papers");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(26, "a", 18);
            i0.ɵɵlistener("click", function NavComponent_Template_a_click_26_listener() { return ctx.closeLSide(); });
            i0.ɵɵtext(27, "Tutors");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(28, "a", 19);
            i0.ɵɵlistener("click", function NavComponent_Template_a_click_28_listener() { return ctx.closeLSide(); });
            i0.ɵɵtext(29, "Contact");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(4);
            i0.ɵɵattribute("aria-label", ctx.sidebarOpen ? "Close navigation menu" : "Open navigation menu")("aria-expanded", ctx.sidebarOpen);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.sidebarOpen ? 5 : 6);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("routerLinkActiveOptions", i0.ɵɵpureFunction0(10, _c0));
            i0.ɵɵadvance(10);
            i0.ɵɵclassProp("visible", ctx.sidebarOpen);
            i0.ɵɵadvance();
            i0.ɵɵclassProp("open", ctx.sidebarOpen);
            i0.ɵɵattribute("aria-hidden", !ctx.sidebarOpen);
            i0.ɵɵadvance();
            i0.ɵɵproperty("routerLinkActiveOptions", i0.ɵɵpureFunction0(11, _c0));
        } }, dependencies: [RouterLink, RouterLinkActive], styles: [".site-header[_ngcontent-%COMP%] {\n  --header-height: 76px;\n  position: sticky;\n  top: 0;\n  z-index: 1000;\n  height: var(--header-height);\n  background: rgba(255, 255, 255, 0.97);\n  border-bottom: 1px solid rgba(219, 228, 237, 0.9);\n  box-shadow: 0 4px 18px rgba(15, 39, 64, 0.06);\n  backdrop-filter: blur(12px);\n}\n\n.nav-container[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 3;\n  width: min(calc(100% - var(--layout-gutter)), var(--content-width));\n  height: 100%;\n  margin: 0 auto;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n\n.brand[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  min-height: 48px;\n}\n\n.brand[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  width: 124px;\n  max-height: 62px;\n  object-fit: contain;\n}\n\n.menu-button[_ngcontent-%COMP%] {\n  width: 46px;\n  height: 46px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: 0;\n  border-radius: var(--radius-small);\n  color: var(--color-primary);\n  background: var(--color-primary-soft);\n  cursor: pointer;\n  font-size: 21px;\n}\n\n.desktop-nav[_ngcontent-%COMP%] {\n  display: none;\n}\n\n.mobile-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: var(--header-height) 0 0;\n  z-index: 1;\n  background: rgba(6, 24, 40, 0.56);\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  transition: opacity 0.25s ease, visibility 0.25s ease;\n}\n\n.mobile-backdrop.visible[_ngcontent-%COMP%] {\n  opacity: 1;\n  visibility: visible;\n  pointer-events: auto;\n}\n\n.mobile-nav[_ngcontent-%COMP%] {\n  position: fixed;\n  top: var(--header-height);\n  right: 0;\n  left: 0;\n  z-index: 2;\n  width: 100%;\n  max-height: calc(100dvh - var(--header-height));\n  padding: 14px 20px 22px;\n  display: grid;\n  gap: 4px;\n  overflow-y: auto;\n  background: #ffffff;\n  border-top: 1px solid var(--color-border);\n  border-bottom: 1px solid var(--color-border);\n  box-shadow: 0 20px 34px rgba(15, 39, 64, 0.18);\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  transform: translateY(-12px);\n  transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s ease;\n}\n\n.mobile-nav.open[_ngcontent-%COMP%] {\n  opacity: 1;\n  visibility: visible;\n  pointer-events: auto;\n  transform: translateY(0);\n}\n\n.mobile-nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  min-height: 48px;\n  padding: 12px 14px;\n  display: flex;\n  align-items: center;\n  border-radius: var(--radius-small);\n  color: var(--color-text);\n  font-size: 14px;\n  font-weight: 600;\n  text-decoration: none;\n}\n\n.mobile-nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, \n.mobile-nav[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%] {\n  color: var(--color-primary-dark);\n  background: var(--color-primary-soft);\n}\n\n@media (max-width: 899px) {\n  .site-header[_ngcontent-%COMP%] {\n    --header-height: 68px;\n  }\n\n  .nav-container[_ngcontent-%COMP%] {\n    width: min(calc(100% - var(--layout-gutter-mobile)), var(--content-width));\n  }\n\n  .brand[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    width: 108px;\n    max-height: 54px;\n  }\n\n  .menu-button[_ngcontent-%COMP%] {\n    width: 42px;\n    height: 42px;\n    font-size: 18px;\n  }\n}\n\n@media (min-width: 900px) {\n  .menu-button[_ngcontent-%COMP%], \n   .mobile-nav[_ngcontent-%COMP%], \n   .mobile-backdrop[_ngcontent-%COMP%] {\n    display: none;\n  }\n\n  .desktop-nav[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n  }\n\n  .desktop-nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n    min-height: 44px;\n    padding: 11px 15px;\n    display: inline-flex;\n    align-items: center;\n    border-radius: var(--radius-small);\n    color: var(--color-muted);\n    font-size: 14px;\n    font-weight: 600;\n    text-decoration: none;\n    transition: color 0.2s ease, background 0.2s ease;\n  }\n\n  .desktop-nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, \n   .desktop-nav[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%] {\n    color: var(--color-primary);\n    background: var(--color-primary-soft);\n  }\n\n  .desktop-nav[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%] {\n    margin-left: 8px;\n    padding-inline: 20px;\n    color: #ffffff;\n    background: var(--color-primary);\n  }\n\n  .desktop-nav[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover {\n    color: #ffffff;\n    background: var(--color-primary-dark);\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(NavComponent, [{
        type: Component,
        args: [{ selector: 'app-nav', imports: [RouterLink, RouterLinkActive], template: "<header class=\"site-header\">\n  <div class=\"nav-container\">\n    <a class=\"brand\" routerLink=\"/\" aria-label=\"Second Chance Directory home\">\n      <img src=\"/assets/secondchance.png\" alt=\"Second Chance Directory\">\n    </a>\n\n    <button\n      class=\"menu-button\"\n      type=\"button\"\n      [attr.aria-label]=\"sidebarOpen ? 'Close navigation menu' : 'Open navigation menu'\"\n      [attr.aria-expanded]=\"sidebarOpen\"\n      aria-controls=\"mobile-navigation\"\n      (click)=\"toggleLSide()\"\n    >\n      @if (sidebarOpen) {\n        <i class=\"fa-solid fa-xmark\" aria-hidden=\"true\"></i>\n      } @else {\n        <i class=\"fa-solid fa-bars\" aria-hidden=\"true\"></i>\n      }\n    </button>\n\n    <nav class=\"desktop-nav\" aria-label=\"Main navigation\">\n      <a routerLink=\"/\" routerLinkActive=\"active\" [routerLinkActiveOptions]=\"{ exact: true }\">Home</a>\n      <a routerLink=\"/learning-centres\" routerLinkActive=\"active\">Learning Centres</a>\n      <a routerLink=\"/subjects\" routerLinkActive=\"active\">Exam Papers</a>\n      <a routerLink=\"/tutors\" routerLinkActive=\"active\">Tutors</a>\n      <a class=\"contact-link\" routerLink=\"/\" fragment=\"contact\">Contact</a>\n    </nav>\n  </div>\n\n  <div class=\"mobile-backdrop\" [class.visible]=\"sidebarOpen\" (click)=\"closeLSide()\"></div>\n\n  <nav\n    id=\"mobile-navigation\"\n    class=\"mobile-nav\"\n    [class.open]=\"sidebarOpen\"\n    [attr.aria-hidden]=\"!sidebarOpen\"\n    aria-label=\"Mobile navigation\"\n  >\n    <a routerLink=\"/\" routerLinkActive=\"active\" [routerLinkActiveOptions]=\"{ exact: true }\" (click)=\"closeLSide()\">Home</a>\n    <a routerLink=\"/learning-centres\" routerLinkActive=\"active\" (click)=\"closeLSide()\">Learning Centres</a>\n    <a routerLink=\"/subjects\" routerLinkActive=\"active\" (click)=\"closeLSide()\">Exam Papers</a>\n    <a routerLink=\"/tutors\" routerLinkActive=\"active\" (click)=\"closeLSide()\">Tutors</a>\n    <a routerLink=\"/\" fragment=\"contact\" (click)=\"closeLSide()\">Contact</a>\n  </nav>\n</header>\n", styles: [".site-header {\n  --header-height: 76px;\n  position: sticky;\n  top: 0;\n  z-index: 1000;\n  height: var(--header-height);\n  background: rgba(255, 255, 255, 0.97);\n  border-bottom: 1px solid rgba(219, 228, 237, 0.9);\n  box-shadow: 0 4px 18px rgba(15, 39, 64, 0.06);\n  backdrop-filter: blur(12px);\n}\n\n.nav-container {\n  position: relative;\n  z-index: 3;\n  width: min(calc(100% - var(--layout-gutter)), var(--content-width));\n  height: 100%;\n  margin: 0 auto;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n\n.brand {\n  display: inline-flex;\n  align-items: center;\n  min-height: 48px;\n}\n\n.brand img {\n  display: block;\n  width: 124px;\n  max-height: 62px;\n  object-fit: contain;\n}\n\n.menu-button {\n  width: 46px;\n  height: 46px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: 0;\n  border-radius: var(--radius-small);\n  color: var(--color-primary);\n  background: var(--color-primary-soft);\n  cursor: pointer;\n  font-size: 21px;\n}\n\n.desktop-nav {\n  display: none;\n}\n\n.mobile-backdrop {\n  position: fixed;\n  inset: var(--header-height) 0 0;\n  z-index: 1;\n  background: rgba(6, 24, 40, 0.56);\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  transition: opacity 0.25s ease, visibility 0.25s ease;\n}\n\n.mobile-backdrop.visible {\n  opacity: 1;\n  visibility: visible;\n  pointer-events: auto;\n}\n\n.mobile-nav {\n  position: fixed;\n  top: var(--header-height);\n  right: 0;\n  left: 0;\n  z-index: 2;\n  width: 100%;\n  max-height: calc(100dvh - var(--header-height));\n  padding: 14px 20px 22px;\n  display: grid;\n  gap: 4px;\n  overflow-y: auto;\n  background: #ffffff;\n  border-top: 1px solid var(--color-border);\n  border-bottom: 1px solid var(--color-border);\n  box-shadow: 0 20px 34px rgba(15, 39, 64, 0.18);\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  transform: translateY(-12px);\n  transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s ease;\n}\n\n.mobile-nav.open {\n  opacity: 1;\n  visibility: visible;\n  pointer-events: auto;\n  transform: translateY(0);\n}\n\n.mobile-nav a {\n  min-height: 48px;\n  padding: 12px 14px;\n  display: flex;\n  align-items: center;\n  border-radius: var(--radius-small);\n  color: var(--color-text);\n  font-size: 14px;\n  font-weight: 600;\n  text-decoration: none;\n}\n\n.mobile-nav a:hover,\n.mobile-nav a.active {\n  color: var(--color-primary-dark);\n  background: var(--color-primary-soft);\n}\n\n@media (max-width: 899px) {\n  .site-header {\n    --header-height: 68px;\n  }\n\n  .nav-container {\n    width: min(calc(100% - var(--layout-gutter-mobile)), var(--content-width));\n  }\n\n  .brand img {\n    width: 108px;\n    max-height: 54px;\n  }\n\n  .menu-button {\n    width: 42px;\n    height: 42px;\n    font-size: 18px;\n  }\n}\n\n@media (min-width: 900px) {\n  .menu-button,\n  .mobile-nav,\n  .mobile-backdrop {\n    display: none;\n  }\n\n  .desktop-nav {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n  }\n\n  .desktop-nav a {\n    min-height: 44px;\n    padding: 11px 15px;\n    display: inline-flex;\n    align-items: center;\n    border-radius: var(--radius-small);\n    color: var(--color-muted);\n    font-size: 14px;\n    font-weight: 600;\n    text-decoration: none;\n    transition: color 0.2s ease, background 0.2s ease;\n  }\n\n  .desktop-nav a:hover,\n  .desktop-nav a.active {\n    color: var(--color-primary);\n    background: var(--color-primary-soft);\n  }\n\n  .desktop-nav .contact-link {\n    margin-left: 8px;\n    padding-inline: 20px;\n    color: #ffffff;\n    background: var(--color-primary);\n  }\n\n  .desktop-nav .contact-link:hover {\n    color: #ffffff;\n    background: var(--color-primary-dark);\n  }\n}\n"] }]
    }], null, { closeOnEscape: [{
            type: HostListener,
            args: ['document:keydown.escape']
        }], closeOnDesktopResize: [{
            type: HostListener,
            args: ['window:resize']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(NavComponent, { className: "NavComponent", filePath: "src/app/components/nav/nav.component.ts", lineNumber: 9 }); })();
