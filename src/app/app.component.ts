import { Component, AfterViewInit, OnInit } from '@angular/core';
import { Subscription } from 'rxjs/internal/Subscription';
import { Helpers } from './helpers/helpers';

import { HeadComponent } from './layout/head.component';
import { LeftPanelComponent } from './layout/left-panel.component';
import { HttpResponse } from '@angular/common/http';

import { UserComponent } from './components/users/user.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.styl'],
  providers: [ Helpers ]
})
export class AppComponent implements  OnInit { //Was AfterViewInit

  appHelpers: Helpers;

  subscription: Subscription;

  menuOpen = false;

  // authentication: boolean = false;

  constructor(private helpers: Helpers) {
    this.appHelpers = helpers;
  }

  isAuthenticated() {
    return this.appHelpers.isAuthenticated();
  }

  ngOnInit() { //Was ngAfterViewInit

    if(this.isAuthenticated()) {
      
    }

  }

  toggle() {
    if (!this.menuOpen) {
      document.getElementById("drawer").style.visibility = 'visible';
      document.getElementById("drawer").style.display = 'block';
      document.getElementById("drawer").style.position = 'relative';
      document.getElementById("drawer").style.transform = 'none';
      this.menuOpen = true;
    } else {
      document.getElementById("drawer").style.visibility = 'hidden';
      document.getElementById("drawer").style.display = 'none';
      document.getElementById("drawer").style.position = 'absolute';
      document.getElementById("drawer").style.transform = 'translate3d(100%, 0, 0)';
      this.menuOpen = false;
    }
  }

  title = 'Daily Dashboard and Digital Assets';

  ngOnDestroy() {

    this.subscription.unsubscribe();

  }

}
