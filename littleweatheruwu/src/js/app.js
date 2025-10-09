const getCurrentPosition = async () => {
    try {
        const response = await fetch('https://ipinfo.io/json');
        const location = await response.json();

        console.log('📍 Location:', location.city, location.country);

        const [lat, lon] = location.loc.split(',');
        console.log('📌 Coordinates:', lat, lon);

        return {
            coords: {
                latitude: parseFloat(lat),
                longitude: parseFloat(lon)
            }
        };
    } catch (error) {
        return { coords: { latitude: 48.8566, longitude: 2.3522 } };
    }
};

const getHourlyForecast = async (lat, lon) => {
    const API_KEY = window.APP_CONFIG.apiKey;
    const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}&cnt=5`);

    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

    return response.json();
};

// Start
async function initWeather() {
    try {
        const position = await getCurrentPosition();
        const weatherData = await getHourlyForecast(position.coords.latitude, position.coords.longitude);
        updateWeatherUI(weatherData);

        const advice = window.WeatherAdvice.generateDailyAdvice(weatherData);
                const messageElement = document.getElementById('weather-message'); // ← CET ÉLÉMENT
                if (messageElement) {
                    messageElement.textContent = advice; // ← AVEC LA NOUVELLE CLASSE
                }
        } catch (error) {
        console.log('Error:', error);
    }
}
initWeather();