export class AuthToken {

    public static USERNAME: string = "username"; //perhaps should move this static member variable to tokenService as member variable

    private session_ID_created: boolean;

    private session_ID: string;

    private _Username: string;
    public get Username(): string {
        return this._Username;
    }
    public set Username(value: string) {
        this._Username = value;
    }
  
    private _Password: string;
    public get Password(): string {
        return this._Password;
    }
    public set Password(value: string) {
        this._Password = value;
    }

    constructor(Username: string, Password:string) {
      this._Username = Username;
      this._Password = Password;

      this.session_ID_created = false;
      ;
    }

    public isValid(): boolean {
        //1) Run Existence check of Username against Data source
        //  if exists, goto step 2; else return "false";
        //2) If Username exists in Data Source, verify that the current-user entered
        //login password matches that of the password field of this Username in the data source.
        //  if the passwords are the same, return "true"; else return false;

        //default to true for now
        return true;
    }

    //return auto-generated ID for this user/pass pair that is only guaranteed unique for 
    //this session and has a specific expiration date/time
    public ID(): string {
        if(!this.session_ID_created) {
        
            this.session_ID_created = true;
            this.session_ID = this.generateId(30);

            return this.session_ID;
        } else {
            return this.session_ID;
        }
    }
  
    //auxilliary functions 
    protected dec2hex(dec: number): string {
        return dec < 10 ? '0' + String(dec) : dec.toString(16) 
    }

    protected generateId(len: number): string {
        var intArray = new Uint8Array((len || 40) / 2);
        window.crypto.getRandomValues(intArray);
        return Array.from(intArray, this.dec2hex).join('');
    }

    protected randomAlphaNumericId(): string {
        return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    }

  }