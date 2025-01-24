"use strict";
exports.__esModule = true;
exports.AuthToken = void 0;
var AuthToken = /** @class */ (function () {
    function AuthToken(Username, Password) {
        this._Username = Username;
        this._Password = Password;
        this.session_ID_created = false;
        ;
    }
    Object.defineProperty(AuthToken.prototype, "Username", {
        get: function () {
            return this._Username;
        },
        set: function (value) {
            this._Username = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AuthToken.prototype, "Password", {
        get: function () {
            return this._Password;
        },
        set: function (value) {
            this._Password = value;
        },
        enumerable: false,
        configurable: true
    });
    AuthToken.prototype.isValid = function () {
        //1) Run Existence check of Username against Data source
        //  if exists, goto step 2; else return "false";
        //2) If Username exists in Data Source, verify that the current-user entered
        //login password matches that of the password field of this Username in the data source.
        //  if the passwords are the same, return "true"; else return false;
        //default to true for now
        return true;
    };
    //return auto-generated ID for this user/pass pair that is only guaranteed unique for 
    //this session and has a specific expiration date/time
    AuthToken.prototype.ID = function () {
        if (!this.session_ID_created) {
            this.session_ID_created = true;
            this.session_ID = this.generateId(30);
            return this.session_ID;
        }
        else {
            return this.session_ID;
        }
    };
    //auxilliary functions 
    AuthToken.prototype.dec2hex = function (dec) {
        return dec < 10 ? '0' + String(dec) : dec.toString(16);
    };
    AuthToken.prototype.generateId = function (len) {
        var intArray = new Uint8Array((len || 40) / 2);
        window.crypto.getRandomValues(intArray);
        return Array.from(intArray, this.dec2hex).join('');
    };
    AuthToken.prototype.randomAlphaNumericId = function () {
        return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    };
    AuthToken.USERNAME = "username"; //perhaps should move this static member variable to tokenService as member variable
    return AuthToken;
}());
exports.AuthToken = AuthToken;
