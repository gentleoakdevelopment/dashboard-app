"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.UserComponent = void 0;
var core_1 = require("@angular/core");
var userProfile_1 = require("src/app/models/userProfile");
var authToken_1 = require("src/app/models/authToken");
var forms_1 = require("@angular/forms");
var UserComponent = /** @class */ (function () {
    function UserComponent(helpers, router, tokenService) {
        this.helpers = helpers;
        this.router = router;
        this.tokenService = tokenService;
        this.appHelpers = helpers;
        this.appRouter = router;
        this.appTokenService = tokenService;
        // this.sessionToken = this.appTokenService.getToken(); //get session token id
        // console.log(this.sessionToken);
        //Should check if this userProfile has been created already, if so, retrieve it from the user profile data table
        this.userProfile; // = new UserProfile(this.appTokenService.getToken(AuthToken.USERNAME), "", "", "", "", "", 0);
        // this.userProfileForm = new FormGroup({
        //   usernameOrEmail: new FormControl(this.userProfile.usernameOrEmail, [Validators.required, Validators.minLength(10)]),
        //   password: new FormControl(this.userProfile.password, [Validators.required, Validators.minLength(10)]),
        //   newPassword: new FormControl(this.userProfile.newPassword, [Validators.required, Validators.minLength(10)]),
        //   confirmNewPassword: new FormControl(this.userProfile.confirmNewPassword, [Validators.required, Validators.minLength(10)]),
        //   address1: new FormControl(this.userProfile.address1),
        //   address2: new FormControl(this.userProfile.address2),
        //   phoneNumber: new FormControl(this.userProfile.phoneNumber),
        // })
        this.userProfileForm = new forms_1.FormGroup({
            usernameOrEmail: new forms_1.FormControl(this.tokenService.getToken(authToken_1.AuthToken.USERNAME), [forms_1.Validators.required, forms_1.Validators.minLength(10)]),
            password: new forms_1.FormControl("", [forms_1.Validators.required, forms_1.Validators.minLength(10)]),
            newPassword: new forms_1.FormControl("", [forms_1.Validators.required, forms_1.Validators.minLength(10)]),
            confirmNewPassword: new forms_1.FormControl("", [forms_1.Validators.required, forms_1.Validators.minLength(10)]),
            address1: new forms_1.FormControl(""),
            address2: new forms_1.FormControl(""),
            phoneNumber: new forms_1.FormControl("")
        });
    }
    UserComponent.prototype.submitForm = function () {
        if (this.userProfileForm.valid) {
            //if form is valid, create new instance of userProfile
            this.userProfile = new userProfile_1.UserProfile(this.userProfileForm.value.usernameOrEmail, this.userProfileForm.value.password, this.userProfileForm.value.newPassword, this.userProfileForm.value.confirmNewPassword, this.userProfileForm.value.address1, this.userProfileForm.value.address2, this.userProfileForm.value.phoneNUmber);
            // console.log(this.loginForm.getRawValue());
            console.log(this.userProfile);
            //login
            this.save(this.userProfile);
        }
        else {
            // If Login Form does not have valid input, then the specific validation message error(s) should
            // be shown.  Consider adding a validator for matching common phone number input patterns.
            console.log('Error saving your updated user profile, please try again.');
        }
    };
    UserComponent.prototype.save = function (userProfile) {
        //store userProfle details in a persistent data source of some kind
    };
    UserComponent.prototype.ngOnInit = function () {
        //console.log(this.appRouter.routerState);
        //add a sample user
        // let sampleUser = new User(100, "testUser");
        // this.users[1] = sampleUser;
        //TODO: If authenticated, get a list of all users
        // if (this.helpers.isAuthenticated()) {
        //  this.router.navigate(['/users']);
        // } 
        // else {
        //   this.router.navigate(['/login']);
        // }
    };
    UserComponent = __decorate([
        core_1.Component({
            selector: 'app-user',
            templateUrl: 'user.component.html'
        })
    ], UserComponent);
    return UserComponent;
}());
exports.UserComponent = UserComponent;
