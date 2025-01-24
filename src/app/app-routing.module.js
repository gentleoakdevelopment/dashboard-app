"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AppRoutingModule = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var router_1 = require("@angular/router");
var canActivateAuthGuard_1 = require("./helpers/canActivateAuthGuard");
var login_component_1 = require("./components/login/login.component");
var logout_component_1 = require("./components/login/logout.component");
var dashboard_component_1 = require("./components/dashboard/dashboard.component");
var user_component_1 = require("./components/users/user.component");
var home_component_1 = require("./components/home/home.component");
var register_component_1 = require("./components/register/register.component");
var collections_component_1 = require("./components/collections/collections.component");
var responsive_websites_component_1 = require("./components/responsive-websites/responsive-websites.component");
var api_endpoints_and_docs_component_1 = require("./components/api-endpoints-and-docs/api-endpoints-and-docs.component");
var mobile_apps_component_1 = require("./components/mobile-apps/mobile-apps.component");
var desktop_software_component_1 = require("./components/desktop-software/desktop-software.component");
var tasks_component_1 = require("./components/tasks/tasks.component");
var tablet_apps_component_1 = require("./components/tablet-apps/tablet-apps.component");
var watch_apps_component_1 = require("./components/watch-apps/watch-apps.component");
var weather_component_1 = require("./components/weather/weather.component");
var routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full', canActivate: [canActivateAuthGuard_1.AuthGuard] },
    { path: 'register', component: register_component_1.RegisterComponent },
    { path: 'login', component: login_component_1.LoginComponent },
    { path: 'logout', component: logout_component_1.LogoutComponent },
    { path: 'home', component: home_component_1.HomeComponent, canActivate: [canActivateAuthGuard_1.AuthGuard] },
    { path: 'dashboard', component: dashboard_component_1.DashboardComponent, canActivate: [canActivateAuthGuard_1.AuthGuard] },
    { path: 'user', component: user_component_1.UserComponent },
    { path: 'collections', component: collections_component_1.CollectionsComponent },
    { path: 'responsive-websites', component: responsive_websites_component_1.ResponsiveWebsitesComponent },
    { path: 'api-endpoints', component: api_endpoints_and_docs_component_1.ApiEndpointsAndDocsComponent },
    { path: 'mobile-apps', component: mobile_apps_component_1.MobileAppsComponent },
    { path: 'tablet-apps', component: tablet_apps_component_1.TabletAppsComponent },
    { path: 'watch-apps', component: watch_apps_component_1.WatchAppsComponent },
    { path: 'desktop-software', component: desktop_software_component_1.DesktopSoftwareComponent },
    { path: 'weather', component: weather_component_1.WeatherComponent },
    { path: 'tasks', component: tasks_component_1.TasksComponent, canActivate: [canActivateAuthGuard_1.AuthGuard] }
    // { path: 'weather', component: WeatherComponent },
];
var AppRoutingModule = /** @class */ (function () {
    function AppRoutingModule() {
    }
    AppRoutingModule = __decorate([
        core_1.NgModule({
            imports: [
                common_1.CommonModule,
                router_1.RouterModule.forRoot(routes)
            ],
            exports: [router_1.RouterModule]
        })
    ], AppRoutingModule);
    return AppRoutingModule;
}());
exports.AppRoutingModule = AppRoutingModule;
