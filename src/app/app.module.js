"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AppModule = void 0;
var platform_browser_1 = require("@angular/platform-browser");
var animations_1 = require("@angular/platform-browser/animations");
var core_1 = require("@angular/core");
var button_1 = require("@angular/material/button");
var button_toggle_1 = require("@angular/material/button-toggle");
var checkbox_1 = require("@angular/material/checkbox");
var input_1 = require("@angular/material/input");
var form_field_1 = require("@angular/material/form-field");
var sidenav_1 = require("@angular/material/sidenav");
var app_routing_module_1 = require("./app-routing.module");
var http_1 = require("@angular/common/http");
var app_component_1 = require("./app.component");
var left_panel_component_1 = require("./layout/left-panel.component");
var head_component_1 = require("./layout/head.component");
var login_component_1 = require("./components/login/login.component");
var token_service_1 = require("./services/token.service");
var forms_1 = require("@angular/forms");
var dashboard_component_1 = require("./components/dashboard/dashboard.component");
var user_component_1 = require("./components/users/user.component");
var logout_component_1 = require("./components/login/logout.component");
var home_component_1 = require("./components/home/home.component");
var register_component_1 = require("./components/register/register.component");
var registration_confirmation_component_1 = require("./components/registration-confirmation/registration-confirmation.component");
var collections_component_1 = require("./components/collections/collections.component");
var tasks_component_1 = require("./components/tasks/tasks.component");
var responsive_websites_component_1 = require("./components/responsive-websites/responsive-websites.component");
var api_endpoints_and_docs_component_1 = require("./components/api-endpoints-and-docs/api-endpoints-and-docs.component");
var mobile_apps_component_1 = require("./components/mobile-apps/mobile-apps.component");
var desktop_software_component_1 = require("./components/desktop-software/desktop-software.component");
var tablet_apps_component_1 = require("./components/tablet-apps/tablet-apps.component");
var watch_apps_component_1 = require("./components/watch-apps/watch-apps.component");
var weather_component_1 = require("./components/weather/weather.component");
var AppModule = /** @class */ (function () {
    function AppModule() {
    }
    AppModule = __decorate([
        core_1.NgModule({
            declarations: [
                app_component_1.AppComponent,
                login_component_1.LoginComponent,
                logout_component_1.LogoutComponent,
                head_component_1.HeadComponent,
                left_panel_component_1.LeftPanelComponent,
                dashboard_component_1.DashboardComponent,
                user_component_1.UserComponent,
                home_component_1.HomeComponent,
                register_component_1.RegisterComponent,
                registration_confirmation_component_1.RegistrationConfirmationComponent,
                collections_component_1.CollectionsComponent,
                tasks_component_1.TasksComponent,
                responsive_websites_component_1.ResponsiveWebsitesComponent,
                api_endpoints_and_docs_component_1.ApiEndpointsAndDocsComponent,
                mobile_apps_component_1.MobileAppsComponent,
                desktop_software_component_1.DesktopSoftwareComponent,
                tablet_apps_component_1.TabletAppsComponent,
                watch_apps_component_1.WatchAppsComponent,
                weather_component_1.WeatherComponent
            ],
            imports: [
                platform_browser_1.BrowserModule,
                animations_1.BrowserAnimationsModule,
                button_1.MatButtonModule,
                button_toggle_1.MatButtonToggleModule,
                checkbox_1.MatCheckboxModule,
                input_1.MatInputModule,
                form_field_1.MatFormFieldModule,
                sidenav_1.MatSidenavModule,
                app_routing_module_1.AppRoutingModule,
                http_1.HttpClientModule,
                forms_1.ReactiveFormsModule
            ],
            providers: [token_service_1.TokenService],
            bootstrap: [app_component_1.AppComponent]
        })
    ], AppModule);
    return AppModule;
}());
exports.AppModule = AppModule;
