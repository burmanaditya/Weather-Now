import React from 'react';
import CurrentWeather from './CurrentWeather';
import HourlyForecast from './HourlyForecast';

const WeatherDisplay = ({ weatherData }) => {
  return (
    <div className="space-y-6">
      <CurrentWeather data={weatherData} />
      <HourlyForecast data={weatherData} />
    </div>
  );
};

export default WeatherDisplay;
