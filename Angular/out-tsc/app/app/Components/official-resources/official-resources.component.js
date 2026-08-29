import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
function OfficialResourcesComponent_a_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 14)(1, "span", 15);
    i0.ɵɵelement(2, "i", 16);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span", 17)(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "small");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(8, "i", 18);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const resource_r1 = ctx.$implicit;
    i0.ɵɵproperty("href", resource_r1.url, i0.ɵɵsanitizeUrl);
    i0.ɵɵattribute("aria-label", resource_r1.name + " resources on the official DBE website (opens in a new tab)");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngClass", resource_r1.icon);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(resource_r1.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(resource_r1.description);
} }
export class OfficialResourcesComponent {
    programmeUrl = 'https://www.education.gov.za/Programmes/SecondChanceProgramme.aspx';
    resources = [
        {
            name: 'Accounting',
            description: 'Study guides, lessons and examination support.',
            icon: 'fa-calculator',
            url: 'https://www.education.gov.za/secondchance/CommerceSubjects/Accounting.aspx'
        },
        {
            name: 'English FAL',
            description: 'Language tutorials and study resources.',
            icon: 'fa-book-open',
            url: 'https://www.education.gov.za/secondchance/Languages/EnglishFirstAdditionalLanguage.aspx'
        },
        {
            name: 'Geography',
            description: 'Official subject and examination preparation resources.',
            icon: 'fa-earth-africa',
            url: 'https://www.education.gov.za/secondchance/SocialSubjects/Geography.aspx'
        },
        {
            name: 'History',
            description: 'Source-based learning and examination support.',
            icon: 'fa-landmark',
            url: 'https://www.education.gov.za/secondchance/SocialSubjects/History.aspx'
        },
        {
            name: 'Mathematics',
            description: 'Topic guidance, lessons and practice resources.',
            icon: 'fa-square-root-variable',
            url: 'https://www.education.gov.za/secondchance/MathsSubjects/Mathematics.aspx'
        },
        {
            name: 'Mathematical Literacy',
            description: 'Guided lessons and practical revision material.',
            icon: 'fa-chart-column',
            url: 'https://www.education.gov.za/secondchance/MathsSubjects/MathematicalLiteracy.aspx'
        },
        {
            name: 'Life Sciences',
            description: 'Revision material and official subject support.',
            icon: 'fa-dna',
            url: 'https://www.education.gov.za/secondchance/ScienceSubjects/LifeSciences.aspx'
        }
    ];
    static ɵfac = function OfficialResourcesComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || OfficialResourcesComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: OfficialResourcesComponent, selectors: [["app-official-resources"]], decls: 30, vars: 2, consts: [["aria-labelledby", "official-resources-title", 1, "official-section"], [1, "official-container"], [1, "section-heading"], [1, "eyebrow"], ["id", "official-resources-title"], ["target", "_blank", "rel", "noopener noreferrer external", 1, "programme-link", 3, "href"], [1, "programme-icon"], ["aria-hidden", "true", 1, "fa-solid", "fa-building-columns"], ["aria-hidden", "true", 1, "fa-solid", "fa-arrow-up-right-from-square"], [1, "subject-heading"], [1, "resource-grid"], ["class", "resource-card", "target", "_blank", "rel", "noopener noreferrer external", 3, "href", 4, "ngFor", "ngForOf"], [1, "independence-notice"], ["aria-hidden", "true", 1, "fa-solid", "fa-circle-info"], ["target", "_blank", "rel", "noopener noreferrer external", 1, "resource-card", 3, "href"], [1, "resource-icon"], ["aria-hidden", "true", 1, "fa-solid", 3, "ngClass"], [1, "resource-copy"], ["aria-hidden", "true", 1, "fa-solid", "fa-arrow-up-right-from-square", "external-icon"]], template: function OfficialResourcesComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "div")(4, "span", 3);
            i0.ɵɵtext(5, "Official government referrals");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "h2", 4);
            i0.ɵɵtext(7, "Continue on the DBE Second Chance website");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "p");
            i0.ɵɵtext(9, " Use these referrals to access programme information and subject-support material maintained by the South African Department of Basic Education. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "a", 5)(11, "span", 6);
            i0.ɵɵelement(12, "i", 7);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "span")(14, "small");
            i0.ɵɵtext(15, "Official education.gov.za page");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "strong");
            i0.ɵɵtext(17, "Second Chance Matric Programme");
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(18, "i", 8);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "div", 9)(20, "h3");
            i0.ɵɵtext(21, "Official subject-resource pages");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(22, "p");
            i0.ɵɵtext(23, "These links open directly on education.gov.za in a new tab.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(24, "div", 10);
            i0.ɵɵtemplate(25, OfficialResourcesComponent_a_25_Template, 9, 5, "a", 11);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(26, "aside", 12);
            i0.ɵɵelement(27, "i", 13);
            i0.ɵɵelementStart(28, "p");
            i0.ɵɵtext(29, " Second Chance Directory is an independent directory and is not an official Department of Basic Education website. External content, names and resources remain the property of their respective owners and are maintained by the DBE. ");
            i0.ɵɵelementEnd()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(10);
            i0.ɵɵproperty("href", ctx.programmeUrl, i0.ɵɵsanitizeUrl);
            i0.ɵɵadvance(15);
            i0.ɵɵproperty("ngForOf", ctx.resources);
        } }, dependencies: [CommonModule, i1.NgClass, i1.NgForOf], styles: [".official-section[_ngcontent-%COMP%] {\n  padding: var(--section-space) 0;\n  background: #ffffff;\n}\n\n.official-container[_ngcontent-%COMP%] {\n  width: min(calc(100% - var(--layout-gutter)), var(--content-width));\n  margin: 0 auto;\n}\n\n.section-heading[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(340px, 0.72fr);\n  align-items: end;\n  gap: 50px;\n}\n\n.eyebrow[_ngcontent-%COMP%] {\n  color: var(--color-accent-dark);\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 1.5px;\n  text-transform: uppercase;\n}\n\n.section-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  max-width: 680px;\n  margin: 8px 0 13px;\n  color: var(--color-navy);\n  font-size: clamp(30px, 4vw, 42px);\n  line-height: 1.2;\n}\n\n.section-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  max-width: 680px;\n  margin: 0;\n  color: var(--color-muted);\n  font-size: 14px;\n  line-height: 1.75;\n}\n\n.programme-link[_ngcontent-%COMP%] {\n  min-height: 108px;\n  padding: 20px;\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: center;\n  gap: 15px;\n  border: 1px solid #bcd7e8;\n  border-radius: var(--radius-card);\n  color: inherit;\n  text-decoration: none;\n  background: linear-gradient(135deg, #f4fbff, #e9f5fb);\n  box-shadow: var(--shadow-card);\n  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;\n}\n\n.programme-link[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px);\n  border-color: var(--color-primary);\n  box-shadow: var(--shadow-card-hover);\n}\n\n.programme-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 14px;\n  color: #ffffff;\n  background: var(--color-primary);\n  font-size: 21px;\n}\n\n.programme-link[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], \n.programme-link[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n}\n\n.programme-link[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  margin-bottom: 4px;\n  color: var(--color-primary);\n  font-size: 9px;\n  font-weight: 700;\n  letter-spacing: 0.5px;\n  text-transform: uppercase;\n}\n\n.programme-link[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-navy);\n  font-size: 14px;\n  line-height: 1.45;\n}\n\n.programme-link[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%] {\n  color: var(--color-primary);\n  font-size: 12px;\n}\n\n.subject-heading[_ngcontent-%COMP%] {\n  margin: 48px 0 18px;\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 20px;\n}\n\n.subject-heading[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], \n.subject-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n\n.subject-heading[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: var(--color-navy);\n  font-size: 19px;\n}\n\n.subject-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  font-size: 11px;\n}\n\n.resource-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 15px;\n}\n\n.resource-card[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: 122px;\n  padding: 18px 40px 18px 18px;\n  display: flex;\n  align-items: flex-start;\n  gap: 13px;\n  border: 1px solid var(--color-border);\n  border-radius: 13px;\n  color: inherit;\n  text-decoration: none;\n  background: #fbfdff;\n  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;\n}\n\n.resource-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px);\n  border-color: #b4d2e4;\n  box-shadow: var(--shadow-card);\n}\n\n.resource-icon[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  flex: 0 0 40px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 11px;\n  color: var(--color-primary);\n  background: var(--color-primary-soft);\n}\n\n.resource-copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \n.resource-copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n}\n\n.resource-copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  margin: 1px 0 5px;\n  color: var(--color-navy);\n  font-size: 13px;\n}\n\n.resource-copy[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  font-size: 10px;\n  line-height: 1.55;\n}\n\n.external-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 19px;\n  right: 17px;\n  color: #8ca0af;\n  font-size: 10px;\n}\n\n.independence-notice[_ngcontent-%COMP%] {\n  margin-top: 22px;\n  padding: 15px 17px;\n  display: flex;\n  align-items: flex-start;\n  gap: 11px;\n  border: 1px solid #d9e4ec;\n  border-radius: 11px;\n  color: #52687a;\n  background: #f7fafc;\n}\n\n.independence-notice[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-top: 3px;\n  color: var(--color-primary);\n}\n\n.independence-notice[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 10px;\n  line-height: 1.65;\n}\n\n@media (max-width: 900px) {\n  .section-heading[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    align-items: start;\n    gap: 28px;\n  }\n\n  .resource-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n\n@media (max-width: 600px) {\n  .official-section[_ngcontent-%COMP%] {\n    padding: var(--section-space-mobile) 0;\n  }\n\n  .official-container[_ngcontent-%COMP%] {\n    width: min(calc(100% - var(--layout-gutter-mobile)), var(--content-width));\n  }\n\n  .programme-link[_ngcontent-%COMP%] {\n    min-width: 0;\n  }\n\n  .subject-heading[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    flex-direction: column;\n  }\n\n  .resource-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(OfficialResourcesComponent, [{
        type: Component,
        args: [{ selector: 'app-official-resources', imports: [CommonModule], template: "<section class=\"official-section\" aria-labelledby=\"official-resources-title\">\n  <div class=\"official-container\">\n    <div class=\"section-heading\">\n      <div>\n        <span class=\"eyebrow\">Official government referrals</span>\n        <h2 id=\"official-resources-title\">Continue on the DBE Second Chance website</h2>\n        <p>\n          Use these referrals to access programme information and subject-support\n          material maintained by the South African Department of Basic Education.\n        </p>\n      </div>\n\n      <a\n        class=\"programme-link\"\n        [href]=\"programmeUrl\"\n        target=\"_blank\"\n        rel=\"noopener noreferrer external\"\n      >\n        <span class=\"programme-icon\"><i class=\"fa-solid fa-building-columns\" aria-hidden=\"true\"></i></span>\n        <span>\n          <small>Official education.gov.za page</small>\n          <strong>Second Chance Matric Programme</strong>\n        </span>\n        <i class=\"fa-solid fa-arrow-up-right-from-square\" aria-hidden=\"true\"></i>\n      </a>\n    </div>\n\n    <div class=\"subject-heading\">\n      <h3>Official subject-resource pages</h3>\n      <p>These links open directly on education.gov.za in a new tab.</p>\n    </div>\n\n    <div class=\"resource-grid\">\n      <a\n        class=\"resource-card\"\n        *ngFor=\"let resource of resources\"\n        [href]=\"resource.url\"\n        target=\"_blank\"\n        rel=\"noopener noreferrer external\"\n        [attr.aria-label]=\"resource.name + ' resources on the official DBE website (opens in a new tab)'\"\n      >\n        <span class=\"resource-icon\"><i class=\"fa-solid\" [ngClass]=\"resource.icon\" aria-hidden=\"true\"></i></span>\n        <span class=\"resource-copy\">\n          <strong>{{ resource.name }}</strong>\n          <small>{{ resource.description }}</small>\n        </span>\n        <i class=\"fa-solid fa-arrow-up-right-from-square external-icon\" aria-hidden=\"true\"></i>\n      </a>\n    </div>\n\n    <aside class=\"independence-notice\">\n      <i class=\"fa-solid fa-circle-info\" aria-hidden=\"true\"></i>\n      <p>\n        Second Chance Directory is an independent directory and is not an official\n        Department of Basic Education website. External content, names and resources\n        remain the property of their respective owners and are maintained by the DBE.\n      </p>\n    </aside>\n  </div>\n</section>\n", styles: [".official-section {\n  padding: var(--section-space) 0;\n  background: #ffffff;\n}\n\n.official-container {\n  width: min(calc(100% - var(--layout-gutter)), var(--content-width));\n  margin: 0 auto;\n}\n\n.section-heading {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(340px, 0.72fr);\n  align-items: end;\n  gap: 50px;\n}\n\n.eyebrow {\n  color: var(--color-accent-dark);\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 1.5px;\n  text-transform: uppercase;\n}\n\n.section-heading h2 {\n  max-width: 680px;\n  margin: 8px 0 13px;\n  color: var(--color-navy);\n  font-size: clamp(30px, 4vw, 42px);\n  line-height: 1.2;\n}\n\n.section-heading p {\n  max-width: 680px;\n  margin: 0;\n  color: var(--color-muted);\n  font-size: 14px;\n  line-height: 1.75;\n}\n\n.programme-link {\n  min-height: 108px;\n  padding: 20px;\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: center;\n  gap: 15px;\n  border: 1px solid #bcd7e8;\n  border-radius: var(--radius-card);\n  color: inherit;\n  text-decoration: none;\n  background: linear-gradient(135deg, #f4fbff, #e9f5fb);\n  box-shadow: var(--shadow-card);\n  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;\n}\n\n.programme-link:hover {\n  transform: translateY(-3px);\n  border-color: var(--color-primary);\n  box-shadow: var(--shadow-card-hover);\n}\n\n.programme-icon {\n  width: 52px;\n  height: 52px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 14px;\n  color: #ffffff;\n  background: var(--color-primary);\n  font-size: 21px;\n}\n\n.programme-link small,\n.programme-link strong {\n  display: block;\n}\n\n.programme-link small {\n  margin-bottom: 4px;\n  color: var(--color-primary);\n  font-size: 9px;\n  font-weight: 700;\n  letter-spacing: 0.5px;\n  text-transform: uppercase;\n}\n\n.programme-link strong {\n  color: var(--color-navy);\n  font-size: 14px;\n  line-height: 1.45;\n}\n\n.programme-link > i {\n  color: var(--color-primary);\n  font-size: 12px;\n}\n\n.subject-heading {\n  margin: 48px 0 18px;\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 20px;\n}\n\n.subject-heading h3,\n.subject-heading p {\n  margin: 0;\n}\n\n.subject-heading h3 {\n  color: var(--color-navy);\n  font-size: 19px;\n}\n\n.subject-heading p {\n  color: var(--color-muted);\n  font-size: 11px;\n}\n\n.resource-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 15px;\n}\n\n.resource-card {\n  position: relative;\n  min-height: 122px;\n  padding: 18px 40px 18px 18px;\n  display: flex;\n  align-items: flex-start;\n  gap: 13px;\n  border: 1px solid var(--color-border);\n  border-radius: 13px;\n  color: inherit;\n  text-decoration: none;\n  background: #fbfdff;\n  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;\n}\n\n.resource-card:hover {\n  transform: translateY(-3px);\n  border-color: #b4d2e4;\n  box-shadow: var(--shadow-card);\n}\n\n.resource-icon {\n  width: 40px;\n  height: 40px;\n  flex: 0 0 40px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 11px;\n  color: var(--color-primary);\n  background: var(--color-primary-soft);\n}\n\n.resource-copy strong,\n.resource-copy small {\n  display: block;\n}\n\n.resource-copy strong {\n  margin: 1px 0 5px;\n  color: var(--color-navy);\n  font-size: 13px;\n}\n\n.resource-copy small {\n  color: var(--color-muted);\n  font-size: 10px;\n  line-height: 1.55;\n}\n\n.external-icon {\n  position: absolute;\n  top: 19px;\n  right: 17px;\n  color: #8ca0af;\n  font-size: 10px;\n}\n\n.independence-notice {\n  margin-top: 22px;\n  padding: 15px 17px;\n  display: flex;\n  align-items: flex-start;\n  gap: 11px;\n  border: 1px solid #d9e4ec;\n  border-radius: 11px;\n  color: #52687a;\n  background: #f7fafc;\n}\n\n.independence-notice i {\n  margin-top: 3px;\n  color: var(--color-primary);\n}\n\n.independence-notice p {\n  margin: 0;\n  font-size: 10px;\n  line-height: 1.65;\n}\n\n@media (max-width: 900px) {\n  .section-heading {\n    grid-template-columns: 1fr;\n    align-items: start;\n    gap: 28px;\n  }\n\n  .resource-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n\n@media (max-width: 600px) {\n  .official-section {\n    padding: var(--section-space-mobile) 0;\n  }\n\n  .official-container {\n    width: min(calc(100% - var(--layout-gutter-mobile)), var(--content-width));\n  }\n\n  .programme-link {\n    min-width: 0;\n  }\n\n  .subject-heading {\n    align-items: flex-start;\n    flex-direction: column;\n  }\n\n  .resource-grid {\n    grid-template-columns: 1fr;\n  }\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(OfficialResourcesComponent, { className: "OfficialResourcesComponent", filePath: "src/app/components/official-resources/official-resources.component.ts", lineNumber: 17 }); })();
