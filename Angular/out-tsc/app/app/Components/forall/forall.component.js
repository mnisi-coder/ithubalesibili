import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { schools } from '../../data/schools';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@angular/common";
import * as i3 from "@angular/router";
const _c0 = a0 => ["/centre", a0];
function ForallComponent_button_15_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 24);
    i0.ɵɵlistener("click", function ForallComponent_button_15_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.searchTerm = ""); });
    i0.ɵɵelement(1, "i", 25);
    i0.ɵɵelementEnd();
} }
function ForallComponent_option_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 26);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const province_r3 = ctx.$implicit;
    i0.ɵɵproperty("value", province_r3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(province_r3);
} }
function ForallComponent_button_40_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 27);
    i0.ɵɵlistener("click", function ForallComponent_button_40_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.resetFilters()); });
    i0.ɵɵelement(1, "i", 28);
    i0.ɵɵtext(2, " Reset filters ");
    i0.ɵɵelementEnd();
} }
function ForallComponent_article_42_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 29)(1, "div", 30)(2, "div")(3, "span", 31);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2")(6, "a", 32);
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(8, "span", 33);
    i0.ɵɵelement(9, "i", 34);
    i0.ɵɵtext(10, " Listed");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "p", 35);
    i0.ɵɵelement(12, "i", 36);
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "p", 37);
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "div", 38)(17, "a", 39);
    i0.ɵɵelement(18, "i", 40);
    i0.ɵɵtext(19, " Directions ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "a", 41);
    i0.ɵɵtext(21, " View Centre ");
    i0.ɵɵelement(22, "i", 42);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const school_r5 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(school_r5.province);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(7, _c0, school_r5.slug));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(school_r5.slug);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(school_r5.location);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(school_r5.address);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("href", ctx_r1.getDirectionsUrl(school_r5.address), i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(9, _c0, school_r5.slug));
} }
function ForallComponent_div_43_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 43);
    i0.ɵɵelement(1, "i", 44);
    i0.ɵɵelementStart(2, "h2");
    i0.ɵɵtext(3, "No centres found");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5, "Try a different search or clear your province filter.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 27);
    i0.ɵɵlistener("click", function ForallComponent_div_43_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.resetFilters()); });
    i0.ɵɵtext(7, "Clear filters");
    i0.ɵɵelementEnd()();
} }
export class ForallComponent {
    searchTerm = '';
    selectedProvince = '';
    sortBy = 'slug';
    schools = schools;
    provinces = [...new Set(this.schools.map(school => school.province))].sort();
    get hasActiveFilters() {
        return Boolean(this.searchTerm.trim()) || Boolean(this.selectedProvince) || this.sortBy !== 'slug';
    }
    resetFilters() {
        this.searchTerm = '';
        this.selectedProvince = '';
        this.sortBy = 'slug';
    }
    getDirectionsUrl(address) {
        return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    }
    trackBySchoolSlug(_, school) {
        return school.slug;
    }
    filteredSchools() {
        const terms = this.searchTerm.toLowerCase().trim().split(/\s+/).filter(Boolean);
        let filtered = this.schools.filter(school => {
            const searchable = `${school.slug} ${school.location} ${school.address} ${school.province}`.toLowerCase();
            return terms.every(term => searchable.includes(term));
        });
        if (this.selectedProvince) {
            filtered = filtered.filter(school => school.province === this.selectedProvince);
        }
        if (this.sortBy === 'slug') {
            filtered = [...filtered].sort((a, b) => a.slug.localeCompare(b.slug));
        }
        if (this.sortBy === 'location') {
            filtered = [...filtered].sort((a, b) => a.location.localeCompare(b.location));
        }
        return filtered;
    }
    static ɵfac = function ForallComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ForallComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ForallComponent, selectors: [["app-forall"]], decls: 44, vars: 12, consts: [[1, "directory-page"], [1, "page-header"], ["aria-label", "Search and filter learning centres", 1, "search-panel", "directory-controls"], [1, "search-field"], ["for", "centre-search"], [1, "input-wrap"], ["aria-hidden", "true", 1, "fa-solid", "fa-magnifying-glass"], ["id", "centre-search", "type", "search", "placeholder", "Search by centre, town, address or province", 3, "ngModelChange", "ngModel"], ["type", "button", "aria-label", "Clear centre search", 3, "click", 4, "ngIf"], [1, "filter-row", "directory-filter-grid"], [1, "select-field"], ["for", "province-filter"], ["id", "province-filter", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["for", "centre-sort"], ["id", "centre-sort", 3, "ngModelChange", "ngModel"], ["value", "slug"], ["value", "location"], ["aria-live", "polite", 1, "results-toolbar"], ["type", "button", 3, "click", 4, "ngIf"], ["aria-label", "Learning-centre results", 1, "centre-grid"], ["class", "centre-card", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["class", "empty-state", 4, "ngIf"], ["type", "button", "aria-label", "Clear centre search", 3, "click"], ["aria-hidden", "true", 1, "fa-solid", "fa-xmark"], [3, "value"], ["type", "button", 3, "click"], ["aria-hidden", "true", 1, "fa-solid", "fa-rotate-left"], [1, "centre-card"], [1, "card-heading"], [1, "province-label"], [1, "stretched-link", 3, "routerLink"], [1, "status-badge"], ["aria-hidden", "true", 1, "fa-solid", "fa-check"], [1, "location"], ["aria-hidden", "true", 1, "fa-solid", "fa-location-dot"], [1, "address"], [1, "card-actions"], ["target", "_blank", "rel", "noopener noreferrer", 1, "directions-link", 3, "href"], ["aria-hidden", "true", 1, "fa-solid", "fa-diamond-turn-right"], [1, "view-link", 3, "routerLink"], ["aria-hidden", "true", 1, "fa-solid", "fa-arrow-right"], [1, "empty-state"], ["aria-hidden", "true", 1, "fa-solid", "fa-school"]], template: function ForallComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main", 0)(1, "header", 1)(2, "span");
            i0.ɵɵtext(3, "Learning-centre directory");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "h1");
            i0.ɵɵtext(5, "Find support near you");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "p");
            i0.ɵɵtext(7, "Search matric rewrite and second chance learning centres across South Africa.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(8, "section", 2)(9, "div", 3)(10, "label", 4);
            i0.ɵɵtext(11, "Search learning centres");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "div", 5);
            i0.ɵɵelement(13, "i", 6);
            i0.ɵɵelementStart(14, "input", 7);
            i0.ɵɵtwoWayListener("ngModelChange", function ForallComponent_Template_input_ngModelChange_14_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.searchTerm, $event) || (ctx.searchTerm = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(15, ForallComponent_button_15_Template, 2, 0, "button", 8);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "small");
            i0.ɵɵtext(17, "Use a centre name, municipality, town or province.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(18, "div", 9)(19, "div", 10)(20, "label", 11);
            i0.ɵɵtext(21, "Province");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(22, "select", 12);
            i0.ɵɵtwoWayListener("ngModelChange", function ForallComponent_Template_select_ngModelChange_22_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.selectedProvince, $event) || (ctx.selectedProvince = $event); return $event; });
            i0.ɵɵelementStart(23, "option", 13);
            i0.ɵɵtext(24, "All provinces");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(25, ForallComponent_option_25_Template, 2, 2, "option", 14);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(26, "div", 10)(27, "label", 15);
            i0.ɵɵtext(28, "Sort results");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(29, "select", 16);
            i0.ɵɵtwoWayListener("ngModelChange", function ForallComponent_Template_select_ngModelChange_29_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.sortBy, $event) || (ctx.sortBy = $event); return $event; });
            i0.ɵɵelementStart(30, "option", 17);
            i0.ɵɵtext(31, "Centre name");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(32, "option", 18);
            i0.ɵɵtext(33, "Location");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(34, "section", 19)(35, "div")(36, "strong");
            i0.ɵɵtext(37);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(38, "span");
            i0.ɵɵtext(39);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(40, ForallComponent_button_40_Template, 3, 0, "button", 20);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(41, "section", 21);
            i0.ɵɵtemplate(42, ForallComponent_article_42_Template, 23, 11, "article", 22)(43, ForallComponent_div_43_Template, 8, 0, "div", 23);
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(14);
            i0.ɵɵtwoWayProperty("ngModel", ctx.searchTerm);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.searchTerm);
            i0.ɵɵadvance(7);
            i0.ɵɵtwoWayProperty("ngModel", ctx.selectedProvince);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngForOf", ctx.provinces);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.sortBy);
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate2("", ctx.filteredSchools().length, " ", ctx.filteredSchools().length === 1 ? "centre found" : "centres found", "");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.hasActiveFilters ? "Filtered from " + ctx.schools.length + " listed centres" : "All listed learning centres");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.hasActiveFilters);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngForOf", ctx.filteredSchools())("ngForTrackBy", ctx.trackBySchoolSlug);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.filteredSchools().length === 0);
        } }, dependencies: [FormsModule, i1.NgSelectOption, i1.ɵNgSelectMultipleOption, i1.DefaultValueAccessor, i1.SelectControlValueAccessor, i1.NgControlStatus, i1.NgModel, CommonModule, i2.NgForOf, i2.NgIf, RouterModule, i3.RouterLink], styles: [".centre-grid[_ngcontent-%COMP%] {\n  width: min(calc(100% - var(--layout-gutter)), var(--content-width));\n  margin-inline: auto;\n}\n\n.filter-row[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  align-items: end;\n}\n\n.empty-state[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  min-height: var(--control-height);\n  padding: 12px 18px;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-small);\n  color: var(--color-primary);\n  background: #ffffff;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n}\n\n.centre-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 22px;\n}\n\n.centre-card[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: 290px;\n  padding: 25px;\n  display: flex;\n  flex-direction: column;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-card);\n  background: #ffffff;\n  box-shadow: var(--shadow-card);\n  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;\n}\n\n.centre-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  border-color: #b6d5e8;\n  box-shadow: var(--shadow-card-hover);\n}\n\n.card-heading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 18px;\n}\n\n.province-label[_ngcontent-%COMP%] {\n  color: var(--color-accent-dark);\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.5px;\n  text-transform: uppercase;\n}\n\n.card-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 7px 0 0;\n  font-size: 20px;\n  line-height: 1.35;\n}\n\n.card-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--color-navy);\n  text-decoration: none;\n}\n\n.stretched-link[_ngcontent-%COMP%]::after {\n  content: '';\n  position: absolute;\n  inset: 0;\n}\n\n.status-badge[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n  padding: 6px 10px;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  border-radius: 999px;\n  color: #17663a;\n  background: #e8f7ef;\n  font-size: 10px;\n  font-weight: 700;\n}\n\n.location[_ngcontent-%COMP%] {\n  margin: 21px 0 6px;\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  color: var(--color-primary);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.5;\n}\n\n.location[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-top: 3px;\n}\n\n.address[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--color-muted);\n  font-size: 12px;\n  line-height: 1.7;\n}\n\n.card-actions[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 2;\n  margin-top: auto;\n  padding-top: 22px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n}\n\n.card-actions[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  min-height: 34px;\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 12px;\n  font-weight: 700;\n  text-decoration: none;\n}\n\n.directions-link[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n\n.view-link[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n}\n\n.empty-state[_ngcontent-%COMP%] {\n  grid-column: 1 / -1;\n  padding: 70px 20px;\n  text-align: center;\n  border: 1px dashed #bfcbd5;\n  border-radius: var(--radius-card);\n  background: #ffffff;\n}\n\n.empty-state[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%] {\n  color: #9cacb9;\n  font-size: 38px;\n}\n\n.empty-state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 16px 0 7px;\n  color: var(--color-navy);\n  font-size: 22px;\n}\n\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 20px;\n  color: var(--color-muted);\n}\n\n@media (max-width: 780px) {\n  .centre-grid[_ngcontent-%COMP%] {\n    width: min(calc(100% - var(--layout-gutter-mobile)), var(--content-width));\n  }\n\n  .filter-row[_ngcontent-%COMP%], \n   .centre-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n\n  .centre-grid[_ngcontent-%COMP%] {\n    gap: 16px;\n  }\n\n  .centre-card[_ngcontent-%COMP%] {\n    min-height: 0;\n    padding: 20px;\n  }\n\n  .card-heading[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 10px;\n  }\n\n  .card-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 18px;\n  }\n\n  .address[_ngcontent-%COMP%] {\n    overflow-wrap: anywhere;\n  }\n\n  .card-actions[_ngcontent-%COMP%] {\n    padding-top: 18px;\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 10px;\n  }\n\n  .card-actions[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n    min-height: 44px;\n    padding: 10px 12px;\n    justify-content: center;\n    border: 1px solid var(--color-border);\n    border-radius: 8px;\n    text-align: center;\n  }\n\n  .card-actions[_ngcontent-%COMP%]   .view-link[_ngcontent-%COMP%] {\n    border-color: var(--color-primary);\n    color: #ffffff;\n    background: var(--color-primary);\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ForallComponent, [{
        type: Component,
        args: [{ selector: 'app-forall', imports: [FormsModule, CommonModule, RouterModule], template: "<main class=\"directory-page\">\n  <header class=\"page-header\">\n    <span>Learning-centre directory</span>\n    <h1>Find support near you</h1>\n    <p>Search matric rewrite and second chance learning centres across South Africa.</p>\n  </header>\n\n  <section class=\"search-panel directory-controls\" aria-label=\"Search and filter learning centres\">\n    <div class=\"search-field\">\n      <label for=\"centre-search\">Search learning centres</label>\n      <div class=\"input-wrap\">\n        <i class=\"fa-solid fa-magnifying-glass\" aria-hidden=\"true\"></i>\n        <input\n          id=\"centre-search\"\n          type=\"search\"\n          placeholder=\"Search by centre, town, address or province\"\n          [(ngModel)]=\"searchTerm\"\n        >\n        <button *ngIf=\"searchTerm\" type=\"button\" aria-label=\"Clear centre search\" (click)=\"searchTerm = ''\">\n          <i class=\"fa-solid fa-xmark\" aria-hidden=\"true\"></i>\n        </button>\n      </div>\n      <small>Use a centre name, municipality, town or province.</small>\n    </div>\n\n    <div class=\"filter-row directory-filter-grid\">\n      <div class=\"select-field\">\n        <label for=\"province-filter\">Province</label>\n        <select id=\"province-filter\" [(ngModel)]=\"selectedProvince\">\n          <option value=\"\">All provinces</option>\n          <option *ngFor=\"let province of provinces\" [value]=\"province\">{{ province }}</option>\n        </select>\n      </div>\n\n      <div class=\"select-field\">\n        <label for=\"centre-sort\">Sort results</label>\n        <select id=\"centre-sort\" [(ngModel)]=\"sortBy\">\n          <option value=\"slug\">Centre name</option>\n          <option value=\"location\">Location</option>\n        </select>\n      </div>\n\n    </div>\n  </section>\n\n  <section class=\"results-toolbar\" aria-live=\"polite\">\n    <div>\n      <strong>{{ filteredSchools().length }} {{ filteredSchools().length === 1 ? 'centre found' : 'centres found' }}</strong>\n      <span>{{ hasActiveFilters ? ('Filtered from ' + schools.length + ' listed centres') : 'All listed learning centres' }}</span>\n    </div>\n    <button *ngIf=\"hasActiveFilters\" type=\"button\" (click)=\"resetFilters()\">\n      <i class=\"fa-solid fa-rotate-left\" aria-hidden=\"true\"></i>\n      Reset filters\n    </button>\n  </section>\n\n  <section class=\"centre-grid\" aria-label=\"Learning-centre results\">\n    <article class=\"centre-card\" *ngFor=\"let school of filteredSchools(); trackBy: trackBySchoolSlug\">\n      <div class=\"card-heading\">\n        <div>\n          <span class=\"province-label\">{{ school.province }}</span>\n          <h2>\n            <a class=\"stretched-link\" [routerLink]=\"['/centre', school.slug]\">{{ school.slug }}</a>\n          </h2>\n        </div>\n        <span class=\"status-badge\"><i class=\"fa-solid fa-check\" aria-hidden=\"true\"></i> Listed</span>\n      </div>\n\n      <p class=\"location\"><i class=\"fa-solid fa-location-dot\" aria-hidden=\"true\"></i>{{ school.location }}</p>\n      <p class=\"address\">{{ school.address }}</p>\n\n      <div class=\"card-actions\">\n        <a\n          class=\"directions-link\"\n          [href]=\"getDirectionsUrl(school.address)\"\n          target=\"_blank\"\n          rel=\"noopener noreferrer\"\n        >\n          <i class=\"fa-solid fa-diamond-turn-right\" aria-hidden=\"true\"></i>\n          Directions\n        </a>\n        <a class=\"view-link\" [routerLink]=\"['/centre', school.slug]\">\n          View Centre <i class=\"fa-solid fa-arrow-right\" aria-hidden=\"true\"></i>\n        </a>\n      </div>\n    </article>\n\n    <div class=\"empty-state\" *ngIf=\"filteredSchools().length === 0\">\n      <i class=\"fa-solid fa-school\" aria-hidden=\"true\"></i>\n      <h2>No centres found</h2>\n      <p>Try a different search or clear your province filter.</p>\n      <button type=\"button\" (click)=\"resetFilters()\">Clear filters</button>\n    </div>\n  </section>\n</main>\n", styles: [".centre-grid {\n  width: min(calc(100% - var(--layout-gutter)), var(--content-width));\n  margin-inline: auto;\n}\n\n.filter-row {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  align-items: end;\n}\n\n.empty-state button {\n  min-height: var(--control-height);\n  padding: 12px 18px;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-small);\n  color: var(--color-primary);\n  background: #ffffff;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n}\n\n.centre-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 22px;\n}\n\n.centre-card {\n  position: relative;\n  min-height: 290px;\n  padding: 25px;\n  display: flex;\n  flex-direction: column;\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-card);\n  background: #ffffff;\n  box-shadow: var(--shadow-card);\n  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;\n}\n\n.centre-card:hover {\n  transform: translateY(-4px);\n  border-color: #b6d5e8;\n  box-shadow: var(--shadow-card-hover);\n}\n\n.card-heading {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 18px;\n}\n\n.province-label {\n  color: var(--color-accent-dark);\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.5px;\n  text-transform: uppercase;\n}\n\n.card-heading h2 {\n  margin: 7px 0 0;\n  font-size: 20px;\n  line-height: 1.35;\n}\n\n.card-heading h2 a {\n  color: var(--color-navy);\n  text-decoration: none;\n}\n\n.stretched-link::after {\n  content: '';\n  position: absolute;\n  inset: 0;\n}\n\n.status-badge {\n  flex: 0 0 auto;\n  padding: 6px 10px;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  border-radius: 999px;\n  color: #17663a;\n  background: #e8f7ef;\n  font-size: 10px;\n  font-weight: 700;\n}\n\n.location {\n  margin: 21px 0 6px;\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  color: var(--color-primary);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.5;\n}\n\n.location i {\n  margin-top: 3px;\n}\n\n.address {\n  margin: 0;\n  color: var(--color-muted);\n  font-size: 12px;\n  line-height: 1.7;\n}\n\n.card-actions {\n  position: relative;\n  z-index: 2;\n  margin-top: auto;\n  padding-top: 22px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n}\n\n.card-actions a {\n  min-height: 34px;\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 12px;\n  font-weight: 700;\n  text-decoration: none;\n}\n\n.directions-link {\n  color: var(--color-muted);\n}\n\n.view-link {\n  color: var(--color-primary);\n}\n\n.empty-state {\n  grid-column: 1 / -1;\n  padding: 70px 20px;\n  text-align: center;\n  border: 1px dashed #bfcbd5;\n  border-radius: var(--radius-card);\n  background: #ffffff;\n}\n\n.empty-state > i {\n  color: #9cacb9;\n  font-size: 38px;\n}\n\n.empty-state h2 {\n  margin: 16px 0 7px;\n  color: var(--color-navy);\n  font-size: 22px;\n}\n\n.empty-state p {\n  margin: 0 0 20px;\n  color: var(--color-muted);\n}\n\n@media (max-width: 780px) {\n  .centre-grid {\n    width: min(calc(100% - var(--layout-gutter-mobile)), var(--content-width));\n  }\n\n  .filter-row,\n  .centre-grid {\n    grid-template-columns: 1fr;\n  }\n\n  .centre-grid {\n    gap: 16px;\n  }\n\n  .centre-card {\n    min-height: 0;\n    padding: 20px;\n  }\n\n  .card-heading {\n    flex-direction: column;\n    gap: 10px;\n  }\n\n  .card-heading h2 {\n    font-size: 18px;\n  }\n\n  .address {\n    overflow-wrap: anywhere;\n  }\n\n  .card-actions {\n    padding-top: 18px;\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 10px;\n  }\n\n  .card-actions a {\n    min-height: 44px;\n    padding: 10px 12px;\n    justify-content: center;\n    border: 1px solid var(--color-border);\n    border-radius: 8px;\n    text-align: center;\n  }\n\n  .card-actions .view-link {\n    border-color: var(--color-primary);\n    color: #ffffff;\n    background: var(--color-primary);\n  }\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ForallComponent, { className: "ForallComponent", filePath: "src/app/components/forall/forall.component.ts", lineNumber: 13 }); })();
