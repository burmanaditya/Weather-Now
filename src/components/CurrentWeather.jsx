import React from 'react';
import { getWeatherIcon, getWeatherDescription } from '../utils/weatherUtils';
import { Thermometer, Droplets, Wind, Eye } from 'lucide-react';

const CurrentWeather = ({ data }) => {
  const { current, location } = data;
  const WeatherIcon = getWeatherIcon(current.weatherCode, current.isDay);
  const description = getWeatherDescription(current.weatherCode);

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-white mb-1">
          {location.name}
        </h2>
        <p className="text-white/70">
          {location.country}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-center">
        <div className="text-center">
          <div className="flex items-center justify-center mb-4">
            <WeatherIcon className="w-16 h-16 text-white" />
          </div>
          <div className="text-5xl font-bold text-white mb-2">
            {Math.round(current.temperature)}°C
          </div>
          <p className="text-white/80 text-lg capitalize">
            {description}
          </p>
          <p className="text-white/60 text-sm mt-1">
            Feels like {Math.round(current.apparentTemperature)}°C
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center text-white">
            <Droplets className="w-5 h-5 mr-3" />
            <span className="flex-1">Humidity</span>
            <span className="font-semibold">{current.humidity}%</span>
          </div>
          
          <div className="flex items-center text-white">
            <Wind className="w-5 h-5 mr-3" />
            <span className="flex-1">Wind Speed</span>
            <span className="font-semibold">{current.windSpeed} km/h</span>
          </div>
          
          <div className="flex items-center text-white">
            <Eye className="w-5 h-5 mr-3" />
            <span className="flex-1">Visibility</span>
            <span className="font-semibold">{(current.visibility / 1000).toFixed(1)} km</span>
          </div>
          
          <div className="flex items-center text-white">
            <Thermometer className="w-5 h-5 mr-3" />
            <span className="flex-1">Pressure</span>
            <span className="font-semibold">{current.pressure} hPa</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;