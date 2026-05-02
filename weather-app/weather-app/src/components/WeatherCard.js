import React from 'react';
import './WeatherCard.css';

function WeatherCard({ weather }) {
    const getWeatherIcon = (code) => {
        if (code === 0) return '☀️';
        if (code === 1 || code === 2) return '⛅';
        if (code === 3) return '☁️';
        if (code === 45 || code === 48) return '🌫️';
        if (code >= 51 && code <= 55) return '🌧️';
        if (code >= 61 && code <= 65) return '🌧️';
        if (code >= 71 && code <= 75) return '❄️';
        if (code >= 80 && code <= 82) return '🌦️';
        return '🌡️';
    };

    const getWeatherDescription = (code) => {
        const descriptions = {
            0: 'Clear Sky',
            1: 'Mainly Clear',
            2: 'Partly Cloudy',
            3: 'Overcast',
            45: 'Foggy',
            48: 'Depositing Rime Fog',
            51: 'Light Drizzle',
            53: 'Moderate Drizzle',
            55: 'Dense Drizzle',
            61: 'Slight Rain',
            63: 'Moderate Rain',
            65: 'Heavy Rain',
            71: 'Slight Snow Fall',
            73: 'Moderate Snow Fall',
            75: 'Heavy Snow Fall',
            80: 'Slight Rain Showers',
            81: 'Moderate Rain Showers',
            82: 'Violent Rain Showers',
        };
        return descriptions[code] || 'Unknown Condition';
    };

    return (
        <div className="weather-card">
            <div className="weather-header">
                <h2 className="city-name">
                    {weather.city}, {weather.country}
                </h2>
                <div className="weather-icon">
                    {getWeatherIcon(weather.weathercode)}
                </div>
            </div>
            
            <div className="weather-temp">
                {weather.temperature}°C
            </div>
            
            <div className="weather-details">
                <div className="detail-item">
                    <span className="detail-label">💨 Wind Speed</span>
                    <span className="detail-value">{weather.windspeed} km/h</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">📖 Condition</span>
                    <span className="detail-value">
                        {getWeatherDescription(weather.weathercode)}
                    </span>
                </div>
            </div>
        </div>
    );
}

export default WeatherCard;