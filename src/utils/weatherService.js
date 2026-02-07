import axios from 'axios';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Demo mode data for when API key is not available
const demoWeatherData = {
    name: 'Delhi',
    main: {
        temp: 28,
        feels_like: 30,
        humidity: 65,
        pressure: 1013
    },
    weather: [
        {
            main: 'Haze',
            description: 'haze',
            icon: '50d'
        }
    ],
    wind: {
        speed: 3.5
    },
    visibility: 4000
};

/**
 * Fetch weather data for a city
 * @param {string} city - City name
 * @returns {Promise<Object>} Weather data
 */
export async function getWeatherByCity(city) {
    // If no API key, return demo data
    if (!API_KEY || API_KEY === 'your_api_key_here') {
        console.warn('Using demo weather data. Add VITE_OPENWEATHER_API_KEY to .env for real data.');
        return {
            ...demoWeatherData,
            name: city,
            isDemo: true
        };
    }

    try {
        const response = await axios.get(BASE_URL, {
            params: {
                q: city,
                appid: API_KEY,
                units: 'metric'
            }
        });

        return {
            ...response.data,
            isDemo: false
        };
    } catch (error) {
        if (error.response?.status === 404) {
            throw new Error(`City "${city}" not found. Please check the spelling and try again.`);
        } else if (error.response?.status === 401) {
            throw new Error('Invalid API key. Please check your OpenWeather API key.');
        } else {
            throw new Error('Failed to fetch weather data. Please try again later.');
        }
    }
}

/**
 * Fetch weather data by coordinates
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise<Object>} Weather data
 */
export async function getWeatherByCoords(lat, lon) {
    // If no API key, return demo data
    if (!API_KEY || API_KEY === 'your_api_key_here') {
        console.warn('Using demo weather data. Add VITE_OPENWEATHER_API_KEY to .env for real data.');
        return {
            ...demoWeatherData,
            isDemo: true
        };
    }

    try {
        const response = await axios.get(BASE_URL, {
            params: {
                lat,
                lon,
                appid: API_KEY,
                units: 'metric'
            }
        });

        return {
            ...response.data,
            isDemo: false
        };
    } catch (error) {
        throw new Error('Failed to fetch weather data for your location.');
    }
}

/**
 * Get user's current location weather
 * @returns {Promise<Object>} Weather data
 */
export async function getCurrentLocationWeather() {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error('Geolocation is not supported by your browser.'));
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const weather = await getWeatherByCoords(
                        position.coords.latitude,
                        position.coords.longitude
                    );
                    resolve(weather);
                } catch (error) {
                    reject(error);
                }
            },
            (error) => {
                reject(new Error('Unable to retrieve your location. Please enter a city manually.'));
            }
        );
    });
}
