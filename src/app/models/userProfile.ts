export class UserProfile {

    private _username: string;
    public get username(): string {
        return this._username;
    }
    public set username(value: string) {
        this._username = value;
    }
    private _password: string;
    public get password(): string {
        return this._password;
    }
    public set password(value: string) {
        this._password = value;
    }
    private _newPassword: string;
    public get newPassword(): string {
        return this._newPassword;
    }
    public set newPassword(value: string) {
        this._newPassword = value;
    }
    private _confirmNewPassword: string;
    public get confirmNewPassword(): string {
        return this._confirmNewPassword;
    }
    public set confirmNewPassword(value: string) {
        this._confirmNewPassword = value;
    }
    private _private_email: string;
    public get private_email(): string {
        return this._private_email;
    }
    public set private_email(value: string) {
        this._private_email = value;
    }
    private _address1: string;
    public get address1(): string {
        return this._address1;
    }
    public set address1(value: string) {
        this._address1 = value;
    }
    private _address2: string;
    public get address2(): string {
        return this._address2;
    }
    public set address2(value: string) {
        this._address2 = value;
    }
    private _address3: string;
    public get address3(): string {
        return this._address3;
    }
    public set address3(value: string) {
        this._address3 = value;
    }
    private _address4: string;
    public get address4(): string {
        return this._address4;
    }
    public set address4(value: string) {
        this._address4 = value;
    }
    private _address5: string;
    public get address5(): string {
        return this._address5;
    }
    public set address5(value: string) {
        this._address2 = value;
    }
    private _phoneNumber: string;
    public get phoneNumber(): string {
        return this._phoneNumber;
    }
    public set phoneNumber(value: string) {
        this._phoneNumber = value;
    }

    constructor(username: string, password: string, newPassword: string, confirmNewPassword: string, email: string,
                address1: string, address2: string, address3: string, address4: string, address5: string,
                phoneNumber: string) {
        this._username = username;
        this._password = password;
        this._newPassword = newPassword;
        this._confirmNewPassword = confirmNewPassword;
        this._private_email = email;
        this._address1 = address1;
        this._address2 = address2;
        this._address3 = address3;
        this._address4 = address4;
        this._address5 = address5;
        this._phoneNumber = phoneNumber;
    }
}
