"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.LoginComponent = void 0;
var core_1 = require("@angular/core");
var authToken_1 = require("../../models/authToken");
var forms_1 = require("@angular/forms");
var LoginComponent = /** @class */ (function () {
    function LoginComponent(helpers, router, tokenService) {
        this.helpers = helpers;
        this.router = router;
        this.tokenService = tokenService;
        this.appHelpers = helpers;
        this.appRouter = router;
        this.appTokenService = tokenService;
        this.sessionToken; // = new AuthToken("", "");
        //removed this.sesstionToken.Username and this.sesstionToken.Password because autopopulation does function correctly;
        this.loginForm = new forms_1.FormGroup({
            Username: new forms_1.FormControl("", [forms_1.Validators.required, forms_1.Validators.minLength(7)]),
            Password: new forms_1.FormControl("", [forms_1.Validators.required, forms_1.Validators.minLength(9)]) //need to encrypt password as it is passed in the clear here
        });
    }
    LoginComponent.prototype.submitForm = function () {
        if (this.loginForm.valid) {
            //on valid form submit, create new authToken
            this.sessionToken = new authToken_1.AuthToken(this.loginForm.value.Username, this.loginForm.value.Password);
            // console.log(this.loginForm.getRawValue());
            // console.log(this.loginForm);
            // console.log(this.sessionToken);
            //login
            this.login(this.sessionToken);
        }
        else {
            // If Login Form does not have valid input, then the specific validation message error(s) should
            // be shown.
            console.log('Error logging in, please try again.');
        }
    };
    LoginComponent.prototype.ngOnInit = function () {
        // this.router.navigate(['/login']);
        //auto login for now
        //Todo: Login Form with Username, Password, and Form Submit button
        //this.login();
    };
    LoginComponent.prototype.login = function (sessionToken) {
        // let token: any;
        if (sessionToken.isValid()) {
            console.log(sessionToken.ID());
            this.appTokenService.setToken(sessionToken.ID());
            this.appTokenService.setToken(sessionToken.Username, authToken_1.AuthToken.USERNAME);
            this.router.navigate(['/home']);
        }
        // let tokenService = new TokenService(new HttpClient(), new AppConfig, new Helpers);
        // this.tokenService.auth(authValues).subscribe(token => {
        // this.helpers.setToken(authValues);
        // this.router.navigate(['/dashboard']);
        // });
    };
    LoginComponent = __decorate([
        core_1.Component({
            selector: 'app-login',
            templateUrl: 'login.component.html'
        })
    ], LoginComponent);
    return LoginComponent;
}());
exports.LoginComponent = LoginComponent;
