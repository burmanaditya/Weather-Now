import React, { useState, useEffect } from 'react';
import WeatherSearch from './components/WeatherSearch';
import WeatherDisplay from './components/WeatherDisplay';
import { fetchWeatherData } from './services/weatherApi';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load default weather for a major city on app start
  useEffect(() => {
    handleCitySearch('New Delhi');
  }, []);

  const handleCitySearch = async (cityName) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchWeatherData(cityName);
      setWeatherData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  const getBackgroundClass = () => {
    if (!weatherData) return 'from-blue-400 to-blue-600';
    
    const temp = weatherData.current.temperature;
    const isDay = weatherData.current.isDay;
    
    if (!isDay) return 'from-indigo-900 to-purple-900';
    if (temp > 25) return 'from-yellow-400 to-orange-500';
    if (temp > 15) return 'from-blue-400 to-cyan-500';
    return 'from-gray-400 to-gray-600';
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getBackgroundClass()} transition-all duration-700 ease-in-out`}>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
              Weather Now
            </h1>
            <p className="text-white/80 text-lg">
              Quick weather updates for your outdoor adventures
            </p>
          </div>

          <WeatherSearch onSearch={handleCitySearch} loading={loading} />

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6 max-w-md mx-auto">
              <p className="text-center">{error}</p>
            </div>
          )}

          {weatherData && !loading && (
            <WeatherDisplay weatherData={weatherData} />
          )}

          {loading && (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;