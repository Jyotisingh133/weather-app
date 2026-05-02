import React, { useState, useEffect } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';

function App() {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [city, setCity] = useState('Mumbai');

    const fetchWeather = async (cityName) => {
        setLoading(true);
        setError('');
        
        try {
            // Step 1: Get coordinates from city name
            const geoRes = await fetch(
                `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1&language=en&format=json`
            );
            const geoData = await geoRes.json();
            
            if (!geoData.results || geoData.results.length === 0) {
                throw new Error('City not found! Please enter a valid city name.');
            }

            const { latitude, longitude, name, country } = geoData.results[0];

            // Step 2: Get weather data using coordinates
            const weatherRes = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`
            );
            const weatherData = await weatherRes.json();

            setWeather({
                city: name,
                country: country,
                temperature: weatherData.current_weather.temperature,
                windspeed: weatherData.current_weather.windspeed,
                weathercode: weatherData.current_weather.weathercode,
            });
        } catch (err) {
            setError(err.message);
            setWeather(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWeather(city);
    }, []);

    const handleSearch = (newCity) => {
        setCity(newCity);
        fetchWeather(newCity);
    };

    return (
        <div className="app-container">
            <div className="app-card">
                <h1 className="app-title">
                    🌤️ Weather App
                </h1>
                <SearchBar onSearch={handleSearch} />
                
                {loading && (
                    <div className="loading-spinner">
                        <div className="spinner"></div>
                        <p>Fetching weather data...</p>
                    </div>
                )}
                
                {error && (
                    <div className="error-message">
                        ❌ {error}
                    </div>
                )}
                
                {weather && !loading && (
                    <WeatherCard weather={weather} />
                )}
            </div>
        </div>
    );
}

export default App;