import { Injectable } from '@angular/core';
import { ActivatedRoute, Router, RouterEvent } from '@angular/router';

import { AsyncSubject, Observable } from 'rxjs';
import { AnimationFrameScheduler } from 'rxjs/internal/scheduler/AnimationFrameScheduler';

import { filter, subscribeOn } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })

export class Helpers  {

    protected authenticated = new AsyncSubject<boolean>(); //must be subscribed to

    private router: Router;

    constructor(routerInstance: Router) {

        this.router = routerInstance;
    
    }

    // public isAuthenticated(): boolean{
        
    //     let authenticated = !(window.localStorage['token'] === undefined || 

    //             window.localStorage['token'] === null ||
    
    //             window.localStorage['token'] === 'null' ||
    
    //             window.localStorage['token'] === 'undefined' ||
    
    //             window.localStorage['token'] === '');

    // }

    public isAuthenticated(tokenName: string = 'token'): boolean {

        return (!(window.localStorage[tokenName] === undefined || 

            window.localStorage[tokenName] === null ||

            window.localStorage[tokenName] === 'null' ||

            window.localStorage[tokenName] === 'undefined' ||

            window.localStorage[tokenName] === ''));

    }

    // public authCheckSubscribe(htmlElement: HTMLElement): void {

    //     // (activate)='onActivate($event)'

    //     this.authenticated.subscribe(htmlElement)
    //     //return this.authenticated.subscribe()
    
    // }

    // public isStillAuthenticated(): void {

    //     if (this.isAuthenticated()) {
    //         this.authenticated.next(true);
    //         this.authenticated.complete();
    //     } else // is not authenticated anymore
    //         this.authenticated.next(false);
    //         this.authenticated.complete();
    //     }
    
    // }

    public getToken(tokenName: string = 'token'): any{

        if( window.localStorage[tokenName] === undefined || 

            window.localStorage[tokenName] === null ||

            window.localStorage[tokenName] === 'null' ||

            window.localStorage[tokenName] === 'undefined' ||

            window.localStorage[tokenName] === '') {

            return '';

        }
        
        return window.localStorage[tokenName];
        // let obj = JSON.parse(window.localStorage['token']);

        // return obj.token;

    }

    public setToken(data:any, tokenName: string = 'token'):void {

        this.setStorageToken(data, tokenName);  //JSON.stringify(data)

    }

    public failToken():void {

        this.setStorageToken(undefined);

    }

    public logout():void {

        this.setStorageToken(undefined);

    }

    private setStorageToken(value: string, tokenName: string = 'token'):void {

        window.localStorage[tokenName] = value;

    }

}