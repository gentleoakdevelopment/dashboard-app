import { Injectable } from '@angular/core';

import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Observable } from 'rxjs';

//import { of } from 'rxjs/observable';

import { catchError, map, tap } from 'rxjs/operators';

import { AppConfig } from '../config/config';

import { BaseService } from './base.service';

// import { Token } from '../models/token';

import { Helpers } from '../helpers/helpers';

@Injectable({ providedIn: 'root' })

export class TokenService extends BaseService {

    private pathAPI: string;

    public errorMessage: string = "";

    constructor(private http: HttpClient, private config: AppConfig, helper: Helpers) { 
    
        super(helper);
        this.pathAPI = this.config.get('PathAPI');

    }

    auth(data: any): any {

        let body = JSON.stringify(data);

        console.log(body);

        return this.getToken();

    }

    // private getToken (body: any): Observable<any> {

    //     return this.http.post<any>(this.pathAPI, body, super.header()).pipe(

    //           catchError(super.handleError)

    //         );

    // }

    public getToken (tokenName: string = 'token'): any{
        
        return this.appHelper.getToken(tokenName);

    }

    public setToken(tokenID: string, tokenName: string = 'token') {

        this.appHelper.setToken(tokenID, tokenName);

    }

    public failToken(error: Response | any) {

        this.appHelper.failToken();

        return this.handleError(Response);

    }

}