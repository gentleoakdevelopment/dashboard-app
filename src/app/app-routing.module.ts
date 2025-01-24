import { NgModule }             from '@angular/core';

import { CommonModule } from '@angular/common';

import { RouterModule, Routes } from '@angular/router';

import { AuthGuard }        from './helpers/canActivateAuthGuard';

import { LoginComponent }   from './components/login/login.component';

import { LogoutComponent }   from './components/login/logout.component';

import { DashboardComponent }   from './components/dashboard/dashboard.component';

import { UserComponent }      from './components/users/user.component';
import { HomeComponent } from './components/home/home.component';
import { RegisterComponent } from './components/register/register.component';
import { CollectionsComponent } from './components/collections/collections.component';
import { ResponsiveWebsitesComponent } from './components/responsive-websites/responsive-websites.component';
import { ApiEndpointsAndDocsComponent } from './components/api-endpoints-and-docs/api-endpoints-and-docs.component';
import { MobileAppsComponent } from './components/mobile-apps/mobile-apps.component';
import { DesktopSoftwareComponent } from './components/desktop-software/desktop-software.component';
import { TasksComponent } from './components/tasks/tasks.component';
import { TabletAppsComponent } from './components/tablet-apps/tablet-apps.component';
import { WatchAppsComponent } from './components/watch-apps/watch-apps.component';
import { WeatherComponent } from './components/weather/weather.component';

const routes: Routes = [

  { path: '', redirectTo: '/home', pathMatch: 'full', canActivate: [AuthGuard] }, 

  { path: 'register', component: RegisterComponent },

  { path: 'login', component: LoginComponent }, //better place for auth route?

  { path: 'logout', component: LogoutComponent }, //better place for auth route?

  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] }, //Home page

  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },

  { path: 'user', component: UserComponent }, //, canActivate: [AuthGuard] }

  { path: 'collections', component: CollectionsComponent },

  { path: 'responsive-websites', component: ResponsiveWebsitesComponent },

  { path: 'api-endpoints', component: ApiEndpointsAndDocsComponent },

  { path: 'mobile-apps', component: MobileAppsComponent },

  { path: 'tablet-apps', component: TabletAppsComponent },

  { path: 'watch-apps', component: WatchAppsComponent },

  { path: 'desktop-software', component: DesktopSoftwareComponent },

  { path: 'weather', component: WeatherComponent }, //, canActivate: [AuthGuard] }

  { path: 'tasks', component: TasksComponent, canActivate: [AuthGuard] }

  // { path: 'weather', component: WeatherComponent },

];

@NgModule({

  imports: [ 
    CommonModule,
    RouterModule.forRoot(routes) ],

  exports: [ RouterModule ]

})

export class AppRoutingModule {}
