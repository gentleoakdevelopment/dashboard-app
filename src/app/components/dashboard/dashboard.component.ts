import { Component } from '@angular/core';

@Component({
  standalone: false,

  selector: 'app-dashboard',

  templateUrl: './dashboard.component.html'
})

export class DashboardComponent {

  title = 'Daily Reports';

  //Todo: get result from WeatherService provider 
  //Map WeatherService result to a specific obect class if explicit casting is possible;
  //If not, explicitly set WeatherService result in a helper method that sets the appropriate
  //key,value pairs as the WeatherService response object is being parsed.
  weatherResult = [{
    "date": new Date().toDateString(),
    "celsiusTemperature": "22",
    "fahrenheitTemperature": "71.6",
    "statusCode": 200,
    "statusMessage": "OK"
  }]

  showData: boolean = (this.weatherResult !== null);

}