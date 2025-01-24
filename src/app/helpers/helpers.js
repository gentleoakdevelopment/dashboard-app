"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Helpers = void 0;
var core_1 = require("@angular/core");
var rxjs_1 = require("rxjs");
var Helpers = /** @class */ (function () {
    function Helpers(routerInstance) {
        this.authenticated = new rxjs_1.AsyncSubject(); //must be subscribed to
        this.router = routerInstance;
    }
    // public isAuthenticated(): boolean{
    //     let authenticated = !(window.localStorage['token'] === undefined || 
    //             window.localStorage['token'] === null ||
    //             window.localStorage['token'] === 'null' ||
    //             window.localStorage['token'] === 'undefined' ||
    //             window.localStorage['token'] === '');
    // }
    Helpers.prototype.isAuthenticated = function (tokenName) {
        if (tokenName === void 0) { tokenName = 'token'; }
        return (!(window.localStorage[tokenName] === undefined ||
            window.localStorage[tokenName] === null ||
            window.localStorage[tokenName] === 'null' ||
            window.localStorage[tokenName] === 'undefined' ||
            window.localStorage[tokenName] === ''));
    };
    // public authCheckSubscribe(htmlElement: HTMLElement): void {
    //     // (activate)='onActivate($event)'
    //     this.authenticated.subscribe(htmlElement)
    //     //return this.authenticated.subscribe()
    // }
    // public isStillAuthenticated(): void {
    //     if (this.isAuthenticated()) {
    //         this.authenticated.next(true);
    //         this.authenticated.complete();
    //     } else // is not authenticated anymore
    //         this.authenticated.next(false);
    //         this.authenticated.complete();
    //     }
    // }
    Helpers.prototype.getToken = function (tokenName) {
        if (tokenName === void 0) { tokenName = 'token'; }
        if (window.localStorage[tokenName] === undefined ||
            window.localStorage[tokenName] === null ||
            window.localStorage[tokenName] === 'null' ||
            window.localStorage[tokenName] === 'undefined' ||
            window.localStorage[tokenName] === '') {
            return '';
        }
        return window.localStorage[tokenName];
        // let obj = JSON.parse(window.localStorage['token']);
        // return obj.token;
    };
    Helpers.prototype.setToken = function (data, tokenName) {
        if (tokenName === void 0) { tokenName = 'token'; }
        this.setStorageToken(data, tokenName); //JSON.stringify(data)
    };
    Helpers.prototype.failToken = function () {
        this.setStorageToken(undefined);
    };
    Helpers.prototype.logout = function () {
        this.setStorageToken(undefined);
    };
    Helpers.prototype.setStorageToken = function (value, tokenName) {
        if (tokenName === void 0) { tokenName = 'token'; }
        window.localStorage[tokenName] = value;
    };
    Helpers = __decorate([
        core_1.Injectable({ providedIn: 'root' })
    ], Helpers);
    return Helpers;
}());
exports.Helpers = Helpers;
