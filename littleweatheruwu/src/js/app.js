console.log('Testing API with .env...');

async function getWeather() {
    try {
        // wait
        await new Promise(resolve => setTimeout(resolve, 500));

        // Get API key from window.APP_CONFIG (injected by main process)
        const API_KEY = window.APP_CONFIG?.apiKey;
        console.log("API Key:", API_KEY);
        //if api key is available
        if (!API_KEY) {
            console.log("API Key not available yet");
            return;
        }

        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=Paris&appid=${API_KEY}&units=metric&lang=en`);
        const data = await response.json();

        if (data.name) {
            console.log('API Success:', data.name, data.main.temp + '°C');
        }
    } catch (error) {
        console.log('API Error:', error);
    }
}

getWeather();