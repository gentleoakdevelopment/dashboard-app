import { Component, OnInit } from '@angular/core';
import { Helpers } from './helpers/helpers';

@Component({
  standalone: false,
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  providers: [ Helpers ]
})
export class AppComponent implements  OnInit { //Was AfterViewInit

  appHelpers: Helpers;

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

}
