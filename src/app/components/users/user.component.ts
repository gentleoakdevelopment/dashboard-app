import { Component, OnInit } from '@angular/core';

import { Router } from '@angular/router';

import { Helpers } from '../../helpers/helpers';

import { UserService } from '../../services/user.service';
import { UserProfile } from '../../models/userProfile';
import { TokenService } from '../../services/token.service';
import { AuthToken } from '../../models/authToken';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
 
@Component({
  standalone: false,

  selector: 'app-user',

  templateUrl: 'user.component.html' 

})

export class UserComponent implements OnInit{

  public appHelpers: Helpers;

  private appRouter: Router;

  private appTokenService: TokenService;

  //Form Controls for this component
  //Use Service to get this user's username: this.tokenService.getToken(AuthToken.USERNAME)
  username = new FormControl("giles@gentleoak.com", [Validators.required, Validators.minLength(10)]);
  password = new FormControl("", [Validators.minLength(10)]);
  newPassword = new FormControl("", [Validators.minLength(10)]);
  confirmNewPassword = new FormControl("", [Validators.minLength(10)]);
  email = new FormControl("", [Validators.required, Validators.email]);
  address1 = new FormControl("");
  address2 = new FormControl("");
  address3 = new FormControl("");
  address4 = new FormControl("");
  address5 = new FormControl("");
  phoneNumber = new FormControl("", [Validators.pattern('[0-9]*')]);

  private readonly passwordChangeValidator: ValidatorFn = (form: AbstractControl): ValidationErrors | null => {
    const currentPassword = form.get('password')?.value ?? '';
    const newPassword = form.get('newPassword')?.value ?? '';
    const confirmNewPassword = form.get('confirmNewPassword')?.value ?? '';
    const errors: ValidationErrors = {};

    if (currentPassword || newPassword || confirmNewPassword) {
      if (!currentPassword || !newPassword || !confirmNewPassword) {
        errors['passwordChangeIncomplete'] = true;
      }

      if (newPassword && confirmNewPassword && newPassword !== confirmNewPassword) {
        errors['passwordMismatch'] = true;
      }
    }

    return Object.keys(errors).length ? errors : null;
  };

  //Should be converted into a model class and checked against a persistent USER Database or Data Source
  //to verify user validity in this program's system.
  // sessionToken: AuthToken;

  userProfile: UserProfile;

  userProfileForm: FormGroup;

  constructor(private helpers: Helpers, private router: Router, private tokenService: TokenService) {
    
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

    this.userProfileForm = new FormGroup({
      "username": this.username,
      "password": this.password,
      "newPassword": this.newPassword,
      "confirmNewPassword": this.confirmNewPassword,
      "email": this.email,
      "address1": this.address1,
      "address2": this.address2,
      "address3": this.address3,
      "address4": this.address4,
      "address5": this.address5,
      "phoneNumber": this.phoneNumber
    }, { validators: this.passwordChangeValidator });

    //this.userProfileForm.registerControl("username", this.username);

  }

  submitForm() {
    this.userProfileForm.markAllAsTouched();

    if (this.userProfileForm.valid) {
      const formValue = this.userProfileForm.getRawValue();
      this.userProfile = new UserProfile(
        formValue.username,
        formValue.password,
        formValue.newPassword,
        formValue.confirmNewPassword,
        formValue.email,
        formValue.address1,
        formValue.address2,
        formValue.address3,
        formValue.address4,
        formValue.address5,
        formValue.phoneNumber
      );

      this.save(this.userProfile);
    }
  }

  save(userProfile: UserProfile) {
    //store userProfle details in a persistent data source of some kind
    localStorage[this.userProfileForm.value.username] = userProfile;
  }

  // load(string: username) {
  //   return localStorage[username];
  // }

  togglePSV() {
    let passSection = document.getElementById('changePassword');
    if(passSection.className == "hidden") {
      passSection.className = "visible-cp";
    } else if(passSection.className == "invisible-cp") {
      passSection.className = "visible-cp";
    } else {
      passSection.className = "invisible-cp";
    }
  }

  toggleASV() {
    let passSection = document.getElementById('enterAddress');
    if(passSection.className == "hidden") {
      passSection.className = "visible-ea";
    } else if(passSection.className == "invisible-ea") {
      passSection.className = "visible-ea";
    } else {
      passSection.className = "invisible-ea";
    }
  }

  //Refactor has to be thought through some more as styles have to be specific to each section
  toggleVisibility(sectionID) { //sectionID = "CSS ID for element"
    let passSection = document.getElementById(sectionID);
    if(passSection.className == "hidden") {
      passSection.className = "visible";
    } else if(passSection.className == "invisible") {
      passSection.className = "visible";
    } else {
      passSection.className = "invisible";
    }
  }

  ngOnInit(): void {
    // userProfile = load()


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

  }

  // showUsers(): boolean {          
  //   return this.users.length >= 1;
  // }

}