import { LOCATION_INITIALIZED } from '@angular/common';
import { Component, OnInit } from '@angular/core';

import { ActivatedRoute, RouterModule, Routes, UrlSegment } from '@angular/router';

@Component({
  standalone: false,

  selector: 'app-left-panel',

  templateUrl: './left-panel.component.html'

  //styleUrls: ['./left-panel.component.css']

})

export class LeftPanelComponent implements OnInit{

  title = 'Daily Reports';

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {

  }

}