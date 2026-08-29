import { Injectable } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { map } from 'rxjs';
import { environment } from '../../environments/environment';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common/http";
export class TutorService {
    http;
    baseUrl = environment.apiBaseUrl;
    constructor(http) {
        this.http = http;
    }
    list(filters) {
        let params = new HttpParams();
        for (const [key, value] of Object.entries(filters)) {
            if (value !== undefined && value !== null && value !== '') {
                params = params.set(key, String(value));
            }
        }
        return this.http.get(`${this.baseUrl}/tutors`, { params })
            .pipe(map(response => response.data));
    }
    get(slug) {
        return this.http.get(`${this.baseUrl}/tutors/${encodeURIComponent(slug)}`)
            .pipe(map(response => response.data));
    }
    subjects() {
        return this.http.get(`${this.baseUrl}/subjects`)
            .pipe(map(response => response.data));
    }
    report(payload) {
        return this.http.post(`${this.baseUrl}/enquiries`, {
            type: 'TUTOR_REPORT',
            ...payload
        }).pipe(map(response => response.data));
    }
    static ɵfac = function TutorService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || TutorService)(i0.ɵɵinject(i1.HttpClient)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: TutorService, factory: TutorService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(TutorService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.HttpClient }], null); })();
