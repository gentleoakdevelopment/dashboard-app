//import 'hammerjs';
import { enableProdMode, NgModule } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import {MatButtonModule} from '@angular/material/button';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSidenavModule} from '@angular/material/sidenav';

import {LeftPanelComponent} from './app/layout/left-panel.component'

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';
import { PatternValidator } from '@angular/forms';

// @NgModule({
//   imports: [
//     MatButtonModule,
//     MatCheckboxModule,
//     MatInputModule,
//     MatFormFieldModule,
//     MatSidenavModule
//   ],
//   entryComponents: [ LeftPanelComponent ],
//   declarations: [ LeftPanelComponent ],
//   bootstrap: [ LeftPanelComponent ]
// })
// export class AppModule {}

if (environment.production) {
  enableProdMode();
}

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
