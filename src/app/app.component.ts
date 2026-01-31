import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  city: string = 'Coimbatore';
  weather: any;
  loading: boolean = false;
  error: string = '';

  constructor(private http: HttpClient) {}

  getWeather() {
    this.loading = true;
    this.error = '';

    const apiKey = 'b819506886908326ac9d7548c52c57b1';
    const apiUrl = `https://api.weatherstack.com/current?access_key=${apiKey}&query=${this.city}`;

    this.http.get(apiUrl).subscribe({
      next: (response: any) => {
        this.weather = response.current;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error fetching weather data';
        this.loading = false;
        console.error(err);
      },
    });
  }

  ngOnInit() {
    this.getWeather();
  }
}
