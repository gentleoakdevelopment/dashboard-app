"use strict";
exports.__esModule = true;
exports.UserProfile = void 0;
var UserProfile = /** @class */ (function () {
    function UserProfile(username, password, newPassword, confirmNewPassword, address1, address2, phoneNumber) {
        this.usernameOrEmail = username;
        this.password = password;
        this.newPassword = newPassword;
        this.confirmNewPassword = confirmNewPassword;
        this.address1 = address1;
        this.address2 = address2;
        this.phoneNumber = phoneNumber;
    }
    Object.defineProperty(UserProfile.prototype, "usernameOrEmail", {
        get: function () {
            return this._usernameOrEmail;
        },
        set: function (value) {
            this._usernameOrEmail = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(UserProfile.prototype, "password", {
        get: function () {
            return this._password;
        },
        set: function (value) {
            this._password = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(UserProfile.prototype, "newPassword", {
        get: function () {
            return this._newPassword;
        },
        set: function (value) {
            this._newPassword = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(UserProfile.prototype, "confirmNewPassword", {
        get: function () {
            return this._confirmNewPassword;
        },
        set: function (value) {
            this._confirmNewPassword = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(UserProfile.prototype, "address1", {
        get: function () {
            return this._address1;
        },
        set: function (value) {
            this._address1 = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(UserProfile.prototype, "address2", {
        get: function () {
            return this._address2;
        },
        set: function (value) {
            this._address2 = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(UserProfile.prototype, "phoneNumber", {
        get: function () {
            return this._phoneNumber;
        },
        set: function (value) {
            this._phoneNumber = value;
        },
        enumerable: false,
        configurable: true
    });
    return UserProfile;
}());
exports.UserProfile = UserProfile;
