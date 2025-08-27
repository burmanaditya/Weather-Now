const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';

export const fetchWeatherData = async (cityName) => {
  try {
    const geocodingResponse = await fetch(
      `${GEOCODING_API}?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`
    );
    
    if (!geocodingResponse.ok) {
      throw new Error('Failed to fetch location data');
    }
    
    const geocodingData = await geocodingResponse.json();
    
    if (!geocodingData.results || geocodingData.results.length === 0) {
      throw new Error('City not found. Please check the spelling and try again.');
    }
    
    const location = geocodingData.results[0];
    
    const weatherResponse = await fetch(
      `${WEATHER_API}?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m,surface_pressure,visibility&hourly=temperature_2m,weather_code,is_day&timezone=auto&forecast_days=2`
    );
    
    if (!weatherResponse.ok) {
      throw new Error('Failed to fetch weather data');
    }
    
    const weatherData = await weatherResponse.json();
    
    return {
      current: {
        temperature: weatherData.current.temperature_2m,
        humidity: weatherData.current.relative_humidity_2m,
        apparentTemperature: weatherData.current.apparent_temperature,
        isDay: weatherData.current.is_day,
        precipitation: weatherData.current.precipitation,
        weatherCode: weatherData.current.weather_code,
        windSpeed: weatherData.current.wind_speed_10m,
        windDirection: weatherData.current.wind_direction_10m,
        pressure: weatherData.current.surface_pressure,
        visibility: weatherData.current.visibility,
      },
      hourly: {
        time: weatherData.hourly.time,
        temperature: weatherData.hourly.temperature_2m,
        weatherCode: weatherData.hourly.weather_code,
        isDay: weatherData.hourly.is_day,
      },
      location: {
        name: location.name,
        country: location.country,
        latitude: location.latitude,
        longitude: location.longitude,
      },
    };
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('An unexpected error occurred');
  }
};