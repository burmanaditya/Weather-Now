import React from 'react';
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  Zap, 
  CloudDrizzle,
  Cloudy,
  CloudLightning,
  Snowflake,
  CloudHail
} from 'lucide-react';

const weatherCodeMap = {
  0: { description: 'clear sky', icon: Sun },
  1: { description: 'mainly clear', icon: Sun },
  2: { description: 'partly cloudy', icon: Cloudy },
  3: { description: 'overcast', icon: Cloud },
  45: { description: 'fog', icon: Cloud },
  48: { description: 'depositing rime fog', icon: Cloud },
  51: { description: 'light drizzle', icon: CloudDrizzle },
  53: { description: 'moderate drizzle', icon: CloudDrizzle },
  55: { description: 'dense drizzle', icon: CloudDrizzle },
  56: { description: 'light freezing drizzle', icon: CloudDrizzle },
  57: { description: 'dense freezing drizzle', icon: CloudDrizzle },
  61: { description: 'slight rain', icon: CloudRain },
  63: { description: 'moderate rain', icon: CloudRain },
  65: { description: 'heavy rain', icon: CloudRain },
  66: { description: 'light freezing rain', icon: CloudRain },
  67: { description: 'heavy freezing rain', icon: CloudRain },
  71: { description: 'slight snow fall', icon: CloudSnow },
  73: { description: 'moderate snow fall', icon: CloudSnow },
  75: { description: 'heavy snow fall', icon: CloudSnow },
  77: { description: 'snow grains', icon: Snowflake },
  80: { description: 'slight rain showers', icon: CloudRain },
  81: { description: 'moderate rain showers', icon: CloudRain },
  82: { description: 'violent rain showers', icon: CloudRain },
  85: { description: 'slight snow showers', icon: CloudSnow },
  86: { description: 'heavy snow showers', icon: CloudSnow },
  95: { description: 'thunderstorm', icon: Zap },
  96: { description: 'thunderstorm with slight hail', icon: CloudHail },
  99: { description: 'thunderstorm with heavy hail', icon: CloudHail }
};

export const getWeatherIcon = (weatherCode, isDay) => {
  const weatherInfo = weatherCodeMap[weatherCode] || weatherCodeMap[0];
  
  if (weatherCode <= 1) {
    return isDay ? Sun : Cloud;
  }
  
  return weatherInfo.icon;
};

export const getWeatherDescription = (weatherCode) => {
  const weatherInfo = weatherCodeMap[weatherCode] || weatherCodeMap[0];
  return weatherInfo.description;
};

export const getWindDirection = (degrees) => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
};

export const formatTime = (timeString) => {
  const date = new Date(timeString);
  return date.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true 
  });
};

export const getTemperatureColor = (temperature) => {
  if (temperature > 30) return 'text-red-500';
  if (temperature > 20) return 'text-orange-500';
  if (temperature > 10) return 'text-yellow-500';
  if (temperature > 0) return 'text-blue-500';
  return 'text-cyan-500';
};