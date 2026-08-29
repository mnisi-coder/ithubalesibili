import { Injectable } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common/http";
export class TutorApiService {
    constructor(http) {
        this.http = http;
    }
    getProfile() { return this.http.get(`${environment.apiBaseUrl}/tutor/profile`).pipe(map(r => r.data)); }
    updateProfile(profile) { return this.http.put(`${environment.apiBaseUrl}/tutor/profile`, profile).pipe(map(r => r.data)); }
    subjects() { return this.http.get(`${environment.apiBaseUrl}/subjects`).pipe(map(r => r.data)); }
    updateSubjects(subjects) { return this.http.put(`${environment.apiBaseUrl}/tutor/subjects`, { subjects }).pipe(map(r => r.data)); }
    addQualification(qualification) { return this.http.post(`${environment.apiBaseUrl}/tutor/qualifications`, qualification).pipe(map(r => r.data)); }
    updateQualification(id, qualification) { return this.http.put(`${environment.apiBaseUrl}/tutor/qualifications/${id}`, qualification).pipe(map(r => r.data)); }
    deleteQualification(id) { return this.http.delete(`${environment.apiBaseUrl}/tutor/qualifications/${id}`).pipe(map(r => r.data)); }
    submit() { return this.http.post(`${environment.apiBaseUrl}/tutor/profile/submit`, {}).pipe(map(r => r.data)); }
    adminList(status = 'ALL', q = '') {
        const params = new HttpParams().set('status', status).set('q', q);
        return this.http.get(`${environment.apiBaseUrl}/admin/tutors`, { params }).pipe(map(r => r.data));
    }
    adminGet(id) { return this.http.get(`${environment.apiBaseUrl}/admin/tutors/${id}`).pipe(map(r => r.data)); }
    adminAction(id, action, note) { return this.http.post(`${environment.apiBaseUrl}/admin/tutors/${id}/${action}`, { note }).pipe(map(r => r.data)); }
    static { this.ɵfac = function TutorApiService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || TutorApiService)(i0.ɵɵinject(i1.HttpClient)); }; }
    static { this.ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: TutorApiService, factory: TutorApiService.ɵfac, providedIn: 'root' }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(TutorApiService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.HttpClient }], null); })();
//# sourceMappingURL=tutor-api.service.js.map