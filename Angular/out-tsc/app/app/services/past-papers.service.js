import { HttpClient } from '@angular/common/http';
import { inject, Injectable, REQUEST } from '@angular/core';
import * as i0 from "@angular/core";
export class PastPapersService {
    http = inject(HttpClient);
    request = inject(REQUEST, { optional: true });
    getPapers(subjectSlug, year) {
        const apiPath = `/api/past-papers/${encodeURIComponent(subjectSlug)}/${year}.json`;
        return this.http.get(this.resolveUrl(apiPath));
    }
    resolveUrl(apiPath) {
        if (!this.request)
            return apiPath;
        try {
            return new URL(apiPath, this.request.url).toString();
        }
        catch {
            return apiPath;
        }
    }
    static ɵfac = function PastPapersService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || PastPapersService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: PastPapersService, factory: PastPapersService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PastPapersService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
