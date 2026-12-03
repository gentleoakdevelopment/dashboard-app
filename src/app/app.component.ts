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
    this.menuOpen = !this.menuOpen;
  }

  title = 'Daily Dashboard and Digital Assets';

}
