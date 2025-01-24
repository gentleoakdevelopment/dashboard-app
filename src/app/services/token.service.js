"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.TokenService = void 0;
var core_1 = require("@angular/core");
var base_service_1 = require("./base.service");
var TokenService = /** @class */ (function (_super) {
    __extends(TokenService, _super);
    function TokenService(http, config, helper) {
        var _this = _super.call(this, helper) || this;
        _this.http = http;
        _this.config = config;
        _this.pathAPI = _this.config.get['PathAPI'];
        _this.errorMessage = "";
        return _this;
    }
    TokenService.prototype.auth = function (data) {
        var body = JSON.stringify(data);
        console.log(body);
        return this.getToken();
    };
    // private getToken (body: any): Observable<any> {
    //     return this.http.post<any>(this.pathAPI, body, super.header()).pipe(
    //           catchError(super.handleError)
    //         );
    // }
    TokenService.prototype.getToken = function (tokenName) {
        if (tokenName === void 0) { tokenName = 'token'; }
        return this.appHelper.getToken(tokenName);
    };
    TokenService.prototype.setToken = function (tokenID, tokenName) {
        if (tokenName === void 0) { tokenName = 'token'; }
        this.appHelper.setToken(tokenID, tokenName);
    };
    TokenService.prototype.failToken = function (error) {
        this.appHelper.failToken();
        return this.handleError(Response);
    };
    TokenService = __decorate([
        core_1.Injectable({ providedIn: 'root' })
    ], TokenService);
    return TokenService;
}(base_service_1.BaseService));
exports.TokenService = TokenService;
