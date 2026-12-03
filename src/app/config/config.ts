import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })

export class AppConfig {


    private _config: { [key: string]: string };

    constructor() {

        this._config = { 

            PathAPI: 'https://community-open-weather-map.p.rapidapi.com/weather?callback=test&id=2172797&units=%2522metric%2522%20or%20%2522imperial%2522&mode=xml%252C%20html&q=san%20jose%252C%20us'
                     //Original API Endpoint 'http://localhost:50498/api/'

        };

    }

    get(key: string): string {

        return this._config[key];

    }

};