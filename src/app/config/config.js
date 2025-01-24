"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AppConfig = void 0;
var core_1 = require("@angular/core");
var AppConfig = /** @class */ (function () {
    function AppConfig() {
        this._config = {
            PathAPI: 'https://community-open-weather-map.p.rapidapi.com/weather?callback=test&id=2172797&units=%2522metric%2522%20or%20%2522imperial%2522&mode=xml%252C%20html&q=san%20jose%252C%20us'
            //Original API Endpoint 'http://localhost:50498/api/'
        };
    }
    AppConfig.prototype.get = function (key) {
        return this._config[key];
    };
    AppConfig = __decorate([
        core_1.Injectable({ providedIn: 'root' })
    ], AppConfig);
    return AppConfig;
}());
exports.AppConfig = AppConfig;
;
