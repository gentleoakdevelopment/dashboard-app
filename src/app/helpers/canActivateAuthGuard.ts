import { CanActivate, Router } from '@angular/router';

import { Injectable } from '@angular/core';

import { Observable } from 'rxjs';

import { Helpers } from './helpers';

import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

@Injectable({ providedIn: 'root' })

export class AuthGuard implements CanActivate {

  private router: Router;

  private helper: Helpers;

  constructor(private routerInstance: Router, private helperInstance: Helpers) {

    this.router = routerInstance;

    this.helper = helperInstance;

  }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> | boolean {

    // this.router.events.pipe(filter(events => ))

    // state.root.routeConfig.canActivate();

    return this.helper.isAuthenticated();

    // if (this.helper.isAuthenticated() || this.helper.isStillAuthenticated()) {
    //   this.router.navigate(['/home']);
    // } else { // not authenticated or lost authentication
    //   this.router.navigate(['/login']);
    // }
  }

}
