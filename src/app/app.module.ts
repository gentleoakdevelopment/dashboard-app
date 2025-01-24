import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule } from '@angular/core';

import {MatButtonModule} from '@angular/material/button';
import {MatButtonToggleModule} from '@angular/material/button-toggle'
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSidenavModule} from '@angular/material/sidenav';

import { AppRoutingModule } from './app-routing.module';
import { HttpClientModule } from '@angular/common/http';
import { AppComponent } from './app.component';
import { LeftPanelComponent } from './layout/left-panel.component';
import { HeadComponent } from './layout/head.component';
import { LoginComponent } from './components/login/login.component';
import { TokenService } from './services/token.service';
import { ReactiveFormsModule } from '@angular/forms';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { UserComponent } from './components/users/user.component';
import { LogoutComponent } from './components/login/logout.component';
import { HomeComponent } from './components/home/home.component';
import { RegisterComponent } from './components/register/register.component';
import { RegistrationConfirmationComponent } from './components/registration-confirmation/registration-confirmation.component';
import { CollectionsComponent } from './components/collections/collections.component';
import { TasksComponent } from './components/tasks/tasks.component';
import { ResponsiveWebsitesComponent } from './components/responsive-websites/responsive-websites.component';
import { ApiEndpointsAndDocsComponent } from './components/api-endpoints-and-docs/api-endpoints-and-docs.component';
import { MobileAppsComponent } from './components/mobile-apps/mobile-apps.component';
import { DesktopSoftwareComponent } from './components/desktop-software/desktop-software.component';
import { TabletAppsComponent } from './components/tablet-apps/tablet-apps.component';
import { WatchAppsComponent } from './components/watch-apps/watch-apps.component';
import { WeatherComponent } from './components/weather/weather.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    LogoutComponent,
    HeadComponent,
    LeftPanelComponent,
    DashboardComponent,
    UserComponent,
    HomeComponent,
    RegisterComponent,
    RegistrationConfirmationComponent,
    CollectionsComponent,
    TasksComponent,
    ResponsiveWebsitesComponent,
    ApiEndpointsAndDocsComponent,
    MobileAppsComponent,
    DesktopSoftwareComponent,
    TabletAppsComponent,
    WatchAppsComponent,
    WeatherComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatCheckboxModule,
    MatInputModule,
    MatFormFieldModule,
    MatSidenavModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [TokenService],
  bootstrap: [AppComponent]
})
export class AppModule { }
