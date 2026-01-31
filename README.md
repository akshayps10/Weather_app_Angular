# Angular Weather App

A simple beginner-level Angular weather application that fetches weather data from the WeatherStack API.

## Features

- Search for weather by city name
- Display temperature, weather condition, humidity, and wind speed
- Simple and clean UI
- Loading and error states

## Installation

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm start
   ```

3. Open your browser and navigate to `http://localhost:4200/`

## Usage

- Enter a city name in the input field
- Click the "Search" button to fetch weather data
- The app displays the current weather for the selected city

## API

This app uses the WeatherStack API:
- Endpoint: `https://api.weatherstack.com/current`
- API Key: Configured in `src/app/app.component.ts`

## Project Structure

- `src/app/` - Angular components and modules
- `src/assets/` - Static assets
- `src/styles.css` - Global styles
