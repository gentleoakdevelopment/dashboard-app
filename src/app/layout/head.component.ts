
import { Component } from '@angular/core';

import { LoginComponent } from "../components/login/login.component";
import { LogoutComponent } from "../components/login/logout.component";

@Component({
  standalone: false,

  selector: 'app-head',

  templateUrl: './head.component.html'

})

export class HeadComponent {

  title = "Daily Dashboard and Portfolio";

}