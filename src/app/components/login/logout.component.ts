import { Component, OnInit } from '@angular/core';

import { Router } from '@angular/router';

import { Helpers } from '../../helpers/helpers';

@Component({
  standalone: false,

  selector: 'app-logout',

  templateUrl: './logout.component.html' 

})

export class LogoutComponent implements OnInit {

  private appHelpers: Helpers;

  constructor(private router: Router, private helpers: Helpers) { 

    this.appHelpers = helpers;

  }

  ngOnInit() {

    this.appHelpers.logout();

    this.router.navigate(['/logout']);

  }

}