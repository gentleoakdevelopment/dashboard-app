import { Component, OnInit } from '@angular/core';

import { Router } from '@angular/router';

import { AuthToken } from '../../models/authToken';
import { TokenService } from '../../services/token.service';

import { Helpers } from '../../helpers/helpers';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  standalone: false,

  selector: 'app-login',

  templateUrl: 'login.component.html'

})

export class LoginComponent implements OnInit {

  public appHelpers: Helpers;

  private appRouter: Router;

  private appTokenService: TokenService;

  //Should be converted into a model class and checked against a persistent USER Database or Data Source
  //to verify user validity in this program's system.
  sessionToken: AuthToken;

  loginForm: FormGroup;

  constructor(private helpers: Helpers, private router: Router, private tokenService: TokenService) {
    
    this.appHelpers = helpers;
    this.appRouter = router;
    this.appTokenService = tokenService;
    this.sessionToken;  // = new AuthToken("", "");

    //removed this.sesstionToken.Username and this.sesstionToken.Password because autopopulation does function correctly;
    this.loginForm = new FormGroup({
      Username: new FormControl("", [Validators.required, Validators.minLength(7)]),
      Password: new FormControl("", [Validators.required, Validators.minLength(12)]) //need to encrypt password as it is passed in the clear here
    })

    // this.loginForm.get("Username").valueChanges.subscribe(valid => {
    //   if(valid) {
    //     console.log(valid);
    //    } else {
    //     console.log(this.loginForm.get("Username").errors);
    //    } 
    // })

  }

  submitForm() {
    this.loginForm.updateValueAndValidity();
    console.log(this.loginForm.valid);

    if (this.loginForm.status) {
      
      //on valid form submit, create new authToken
      this.sessionToken = new AuthToken(this.loginForm.value.Username, this.loginForm.value.Password);

      // console.log(this.loginForm.getRawValue());
      // console.log(this.loginForm);

      // console.log(this.sessionToken);

      //login
      this.login(this.sessionToken);
    
    } else {
      // If Login Form does not have valid input, then the specific validation message error(s) should
      // be shown.
      console.log('Error logging in, please try again.');
    
    }
  }

  ngOnInit() {

    // this.router.navigate(['/login']);

    //auto login for now
    //Todo: Login Form with Username, Password, and Form Submit button
    //this.login();

  }

  login(sessionToken: AuthToken): void {
    // let token: any;

    if (sessionToken.isValid()) {

      console.log(sessionToken.ID());

      this.appTokenService.setToken(sessionToken.ID());
      this.appTokenService.setToken(sessionToken.Username, AuthToken.USERNAME);

      this.router.navigate(['/home']);

    }
    
    // let tokenService = new TokenService(new HttpClient(), new AppConfig, new Helpers);

    // this.tokenService.auth(authValues).subscribe(token => {

      // this.helpers.setToken(authValues);

      // this.router.navigate(['/dashboard']);

    // });

  }

} 
