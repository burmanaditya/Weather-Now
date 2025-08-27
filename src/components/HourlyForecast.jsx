import React from 'react';
import { getWeatherIcon } from '../utils/weatherUtils';

const HourlyForecast = ({ data }) => {
  const { hourly } = data;
  
  const next24Hours = Array.from({ length: 24 }, (_, i) => ({
    time: hourly.time[i],
    temperature: hourly.temperature[i],
    weatherCode: hourly.weatherCode[i],
    isDay: hourly.isDay[i]
  }));

  const formatHour = (timeString) => {
    const date = new Date(timeString);
    return date.getHours().toString().padStart(2, '0') + ':00';
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20">
      <h3 className="text-xl font-bold text-white mb-4">24-Hour Forecast</h3>
      
      <div className="overflow-x-auto">
        <div className="flex space-x-4 pb-2">
          {next24Hours.map((hour, index) => {
            const WeatherIcon = getWeatherIcon(hour.weatherCode, hour.isDay);
            const isCurrentHour = index === 0;
            
            return (
              <div
                key={hour.time}
                className={`flex-shrink-0 text-center p-3 rounded-lg transition-all duration-200 ${
                  isCurrentHour 
                    ? 'bg-white/20 border border-white/30' 
                    : 'hover:bg-white/10'
                }`}
                style={{ minWidth: '80px' }}
              >
                <div className="text-white/80 text-sm mb-2">
                  {isCurrentHour ? 'Now' : formatHour(hour.time)}
                </div>
                <div className="flex justify-center mb-2">
                  <WeatherIcon className="w-6 h-6 text-white" />
                </div>
                <div className="text-white font-semibold">
                  {Math.round(hour.temperature)}°
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HourlyForecast;