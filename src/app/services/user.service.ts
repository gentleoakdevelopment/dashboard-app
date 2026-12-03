import { Injectable } from '@angular/core';

import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Observable } from 'rxjs';

import { catchError, map, tap } from 'rxjs/operators';

import { BaseService } from './base.service';

import { User } from '../models/user';

import { AppConfig } from '../config/config';

import { Helpers } from '../helpers/helpers';

@Injectable({ providedIn: 'root' })

export class UserService extends BaseService {

  private pathAPI: string;

  constructor(private http: HttpClient, private config: AppConfig, helper: Helpers) {
    super(helper);
    this.pathAPI = this.config.get('PathAPI');
  }

  /** GET heroes from the server */

  getUsers (): Observable<User[]> {

    return this.http.get<User[]>(this.pathAPI + 'user', super.header());

  }
}