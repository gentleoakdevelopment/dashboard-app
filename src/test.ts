import 'zone.js/testing';
import { getTestBed } from '@angular/core/testing';
import {
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting
} from '@angular/platform-browser-dynamic/testing';

getTestBed().initTestEnvironment(
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting()
);

import './app/app.component.spec';
import './app/models/userProfile.spec';
import './app/components/api-endpoints-and-docs/api-endpoints-and-docs.component.spec';
import './app/components/collections/collections.component.spec';
import './app/components/desktop-software/desktop-software.component.spec';
import './app/components/home/home.component.spec';
import './app/components/mobile-apps/mobile-apps.component.spec';
import './app/components/register/register.component.spec';
import './app/components/registration-confirmation/registration-confirmation.component.spec';
import './app/components/responsive-websites/responsive-websites.component.spec';
import './app/components/tablet-apps/tablet-apps.component.spec';
import './app/components/tasks/tasks.component.spec';
import './app/components/watch-apps/watch-apps.component.spec';
import './app/components/weather/weather.component.spec';
