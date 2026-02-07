import React, { useState, useEffect } from 'react';
import { getWeatherByCity, getCurrentLocationWeather } from '../utils/weatherService';
import { getSafetyTips } from '../utils/safetyTips';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import './Weather.css';

function Weather() {
    const [city, setCity] = useState('');
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [safetyInfo, setSafetyInfo] = useState(null);

    const fetchWeather = async (cityName) => {
        setLoading(true);
        setError(null);

        try {
            const data = await getWeatherByCity(cityName);
            setWeather(data);

            const tips = getSafetyTips(data.weather[0].main);
            setSafetyInfo(tips);
        } catch (err) {
            setError(err.message);
            setWeather(null);
            setSafetyInfo(null);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (city.trim()) {
            fetchWeather(city.trim());
        }
    };

    const handleUseLocation = async () => {
        setLoading(true);
        setError(null);

        try {
            const data = await getCurrentLocationWeather();
            setWeather(data);
            setCity(data.name);

            const tips = getSafetyTips(data.weather[0].main);
            setSafetyInfo(tips);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const getSeverityClass = (severity) => {
        switch (severity) {
            case 'critical': return 'severity-critical';
            case 'high': return 'severity-high';
            case 'medium': return 'severity-medium';
            default: return 'severity-low';
        }
    };

    return (
        <div className="weather-page page">
            <div className="container">
                <div className="page-header">
                    <h1>🌦️ Weather Safety Alerts</h1>
                    <p>Get real-time weather conditions and driving safety recommendations</p>
                </div>

                {/* Search Form */}
                <div className="weather-search card">
                    <form onSubmit={handleSubmit}>
                        <div className="search-input-group">
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Enter city name (e.g., Delhi, Mumbai, Bangalore)"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                            />
                            <button type="submit" className="btn btn-primary">
                                Get Weather
                            </button>
                        </div>
                    </form>

                    <div className="divider">
                        <span>OR</span>
                    </div>

                    <button className="btn btn-secondary" onClick={handleUseLocation}>
                        📍 Use My Location
                    </button>
                </div>

                {/* Loading State */}
                {loading && <LoadingSpinner message="Fetching weather data..." />}

                {/* Error State */}
                {error && !loading && (
                    <ErrorMessage
                        message={error}
                        onRetry={() => city && fetchWeather(city)}
                    />
                )}

                {/* Weather Display */}
                {weather && !loading && (
                    <>
                        <div className="weather-card card fade-in">
                            <div className="weather-header">
                                <div className="weather-location">
                                    <h2>{weather.name}</h2>
                                    {weather.isDemo && (
                                        <span className="demo-badge">Demo Mode</span>
                                    )}
                                </div>
                                <div className="weather-icon-large">
                                    {safetyInfo?.icon || '🌤️'}
                                </div>
                            </div>

                            <div className="weather-main">
                                <div className="temperature">
                                    {Math.round(weather.main.temp)}°C
                                </div>
                                <div className="weather-condition">
                                    {weather.weather[0].main}
                                </div>
                                <div className="feels-like">
                                    Feels like {Math.round(weather.main.feels_like)}°C
                                </div>
                            </div>

                            <div className="weather-details">
                                <div className="detail-item">
                                    <span className="detail-icon">💧</span>
                                    <div>
                                        <div className="detail-label">Humidity</div>
                                        <div className="detail-value">{weather.main.humidity}%</div>
                                    </div>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-icon">💨</span>
                                    <div>
                                        <div className="detail-label">Wind Speed</div>
                                        <div className="detail-value">{weather.wind.speed} m/s</div>
                                    </div>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-icon">👁️</span>
                                    <div>
                                        <div className="detail-label">Visibility</div>
                                        <div className="detail-value">
                                            {weather.visibility ? `${(weather.visibility / 1000).toFixed(1)} km` : 'N/A'}
                                        </div>
                                    </div>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-icon">🌡️</span>
                                    <div>
                                        <div className="detail-label">Pressure</div>
                                        <div className="detail-value">{weather.main.pressure} hPa</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Safety Tips */}
                        {safetyInfo && (
                            <div className={`safety-tips-card card fade-in ${getSeverityClass(safetyInfo.severity)}`}>
                                <div className="safety-header">
                                    <h3>🛡️ Driving Safety Recommendations</h3>
                                    <span className={`severity-badge ${getSeverityClass(safetyInfo.severity)}`}>
                                        {safetyInfo.severity.toUpperCase()} ALERT
                                    </span>
                                </div>

                                <ul className="safety-tips-list">
                                    {safetyInfo.tips.map((tip, index) => (
                                        <li key={index} className="safety-tip-item">
                                            <span className="tip-bullet">✓</span>
                                            {tip}
                                        </li>
                                    ))}
                                </ul>

                                {safetyInfo.severity === 'critical' && (
                                    <div className="critical-warning">
                                        <strong>⚠️ CRITICAL ALERT:</strong> Driving conditions are hazardous.
                                        Consider postponing your trip if possible.
                                    </div>
                                )}
                            </div>
                        )}

                        {weather.isDemo && (
                            <div className="info-box card">
                                <h3>ℹ️ Demo Mode Active</h3>
                                <p>
                                    You're viewing sample weather data. To get real-time weather information:
                                </p>
                                <ol>
                                    <li>Get a free API key from <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer">OpenWeather</a></li>
                                    <li>Create a <code>.env</code> file in the project root</li>
                                    <li>Add: <code>VITE_OPENWEATHER_API_KEY=your_api_key_here</code></li>
                                    <li>Restart the development server</li>
                                </ol>
                            </div>
                        )}
                    </>
                )}

                {/* Initial State */}
                {!weather && !loading && !error && (
                    <div className="empty-state card">
                        <div className="empty-icon">🌍</div>
                        <h3>Ready to Check Weather?</h3>
                        <p>Enter a city name or use your current location to get started.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Weather;
