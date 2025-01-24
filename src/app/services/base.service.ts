import { Injectable } from '@angular/core';

import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Observable } from 'rxjs';

//import { of } from 'rxjs/observable';

import { catchError, map, tap } from 'rxjs/operators';

import { Helpers } from '../helpers/helpers';

@Injectable()

export class BaseService {

    protected appHelper: Helpers;

    constructor(private helper: Helpers) {

      this.appHelper = helper;

    }

    public extractData(req: Request) {

        let body = req.json();

        return body || {};

      }

    

    public handleError(error: Response | any) {

      // In a real-world app, we might use a remote logging infrastructure

      let errMsg: string;

      if (error instanceof Response) {

        const body = error.json() || '';

        const err = body || JSON.stringify(body);

        errMsg = `${error.status} - ${error.statusText || ''} ${err}`;

      } else {

        errMsg = error.message ? error.message : error.toString();

      }

      console.error(errMsg);

      return Observable.throw(errMsg);

      

    }

    

    public header() {

  

      let header = new HttpHeaders({ 'Content-Type': 'application/json' });

  

      if(this.appHelper.isAuthenticated()) {

        //header = header.append('Authorization', 'Bearer ' + this.helper.getToken()); 

        header = header.append('x-rapidapi-key', '1c090e713cmsh2ba35f1fbd36cc8p159895jsnaf28386e0d86'); 

      }

  

      return { headers: header };

    }

  

    //setToken and failToken methods moved to derived class

 }
