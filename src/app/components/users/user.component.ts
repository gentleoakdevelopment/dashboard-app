import { Component, OnInit } from '@angular/core';

import { Router } from '@angular/router';

import { Helpers } from '../../helpers/helpers';

import { UserService } from '../../services/user.service';
import { UserProfile } from '../../models/userProfile';
import { TokenService } from '../../services/token.service';
import { AuthToken } from '../../models/authToken';
import { EmailValidator, FormControl, FormGroup, Validators } from '@angular/forms';
 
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
  private username = new FormControl("giles@gentleoak.com", [Validators.required, Validators.minLength(10)]);
  private password = new FormControl("", [Validators.minLength(10)]);
  private newPassword = new FormControl("", [Validators.minLength(10)]);
  private confirmNewPassword = new FormControl("", [Validators.minLength(10)]);
  private email = new FormControl("", {validators: [Validators.required, Validators.email], updateOn: 'submit'});
  private address1 = new FormControl("");
  private address2 = new FormControl("");
  private address3 = new FormControl("");
  private address4 = new FormControl("");
  private address5 = new FormControl("");
  private phoneNumber = new FormControl("", [Validators.pattern('[0-9]*')]);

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
    })

    //this.userProfileForm.registerControl("username", this.username);

  }

  validateFields() {

  }

  submitForm() {
    // this.userProfileForm.status;
    console.log("username errro is: " + this.username.errors);

    let emailErrorMessages = {};
    // JSON emailErrors;
   
    if (this.email.errors != null && this.email.errors.required) {
      this.userProfileForm.setErrors(this.email.errors);
      let emailRequired = this.email.errors.requried;
      console.log(emailRequired);
    }

    console.log(JSON.stringify(this.userProfileForm.errors))

    console.log(this.userProfileForm.getError('email.errors'))
    // if (this.email.errors){
    //   this.email.errors.forEach(element => {
    //     console.log(element); 
    //   })
    // }
    

    console.log(this.username.value)
    console.log(this.username.status)

    console.log(this.email.value)
    console.log(this.email.status)

    if (this.userProfileForm.valid) {
      
      //if form is valid, create new instance of userProfile
      this.userProfile = new UserProfile(this.userProfileForm.value.username, this.userProfileForm.value.password,
                                        this.userProfileForm.value.newPassword, this.userProfileForm.value.confirmNewPassword, 
                                        this.userProfileForm.value.email, this.userProfileForm.value.address1, 
                                        this.userProfileForm.value.address2, this.userProfileForm.value.address3, 
                                        this.userProfileForm.value.address4, this.userProfileForm.value.address5, 
                                        this.userProfileForm.value.phoneNUmber);

      // console.log(this.loginForm.getRawValue());
      console.log(this.userProfile);

      //login
      this.save(this.userProfile);
    
    } else {
      // If Login Form does not have valid input, then the specific validation message error(s) should
      // be shown.  Consider adding a validator for matching common phone number input patterns.
      console.log('Error saving your updated user profile, please try again.');
      console.log("User Profile Object: " + this.userProfile);
      console.log("User Profile Form Errors: " + this.userProfileForm.errors); 

      return this.userProfileForm;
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