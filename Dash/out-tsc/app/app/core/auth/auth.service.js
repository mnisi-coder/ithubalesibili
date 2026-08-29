import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, map, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common/http";
export class AuthService {
    constructor(http) {
        this.http = http;
        this.userSubject = new BehaviorSubject(null);
        this.user$ = this.userSubject.asObservable();
        this.sessionChecked = false;
    }
    get user() { return this.userSubject.value; }
    login(email, password) {
        return this.http.post(`${environment.apiBaseUrl}/auth/login`, { email, password }, { withCredentials: true }).pipe(map(response => response.data.user), tap(user => { this.userSubject.next(user); this.sessionChecked = true; }));
    }
    ensureSession() {
        if (this.sessionChecked)
            return of(this.userSubject.value);
        return this.http.get(`${environment.apiBaseUrl}/auth/me`, { withCredentials: true }).pipe(map(response => response.data.user), tap(user => { this.userSubject.next(user); this.sessionChecked = true; }), catchError(() => { this.userSubject.next(null); this.sessionChecked = true; return of(null); }));
    }
    logout() {
        return this.http.post(`${environment.apiBaseUrl}/auth/logout`, {}, { withCredentials: true }).pipe(tap(() => this.userSubject.next(null)), map(() => undefined));
    }
    hasAnyRole(roles) {
        return !!this.user && roles.some(role => this.user.roles.includes(role));
    }
    static { this.ɵfac = function AuthService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AuthService)(i0.ɵɵinject(i1.HttpClient)); }; }
    static { this.ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: AuthService, factory: AuthService.ɵfac, providedIn: 'root' }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AuthService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.HttpClient }], null); })();
//# sourceMappingURL=auth.service.js.map