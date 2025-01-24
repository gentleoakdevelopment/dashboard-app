"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AppComponent = void 0;
var core_1 = require("@angular/core");
var helpers_1 = require("./helpers/helpers");
var AppComponent = /** @class */ (function () {
    // authentication: boolean = false;
    function AppComponent(helpers) {
        this.helpers = helpers;
        this.menuOpen = false;
        this.title = 'Daily Dashboard and Digital Assets';
        this.appHelpers = helpers;
    }
    AppComponent.prototype.isAuthenticated = function () {
        return this.appHelpers.isAuthenticated();
    };
    AppComponent.prototype.ngOnInit = function () {
        if (this.isAuthenticated()) {
        }
    };
    AppComponent.prototype.toggle = function () {
        if (!this.menuOpen) {
            document.getElementById("drawer").style.visibility = 'visible';
            document.getElementById("drawer").style.display = 'block';
            document.getElementById("drawer").style.position = 'relative';
            document.getElementById("drawer").style.transform = 'none';
            this.menuOpen = true;
        }
        else {
            document.getElementById("drawer").style.visibility = 'hidden';
            document.getElementById("drawer").style.display = 'none';
            document.getElementById("drawer").style.position = 'absolute';
            document.getElementById("drawer").style.transform = 'translate3d(100%, 0, 0)';
            this.menuOpen = false;
        }
    };
    AppComponent.prototype.ngOnDestroy = function () {
        this.subscription.unsubscribe();
    };
    AppComponent = __decorate([
        core_1.Component({
            selector: 'app-root',
            templateUrl: './app.component.html',
            styleUrls: ['./app.component.styl'],
            providers: [helpers_1.Helpers]
        })
    ], AppComponent);
    return AppComponent;
}());
exports.AppComponent = AppComponent;
