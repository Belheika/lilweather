const weatherGifs = {
    // Sunny/Clear weather
    'Clear': '../src/images/sun.gif',

    // Cloudy weather
    'Clouds': '../src/images/greycloud.gif',
    'Few clouds': '../src/images/suncloudy.gif',
    'Scattered clouds': '../src/images/suncloudy.gif',
    'Broken clouds': '../src/images/moncloudy.gif',
    'Overcast clouds': '../src/images/moncloudy.gif',

    // Rainy weather
    'Rain': '../src/images/cloudheavyrain.gif',
    'Light rain': '../src/images/cloudlightrain.gif',
    'Moderate rain': '../src/images/cloudheavyrain.gif',
    'Heavy rain': '../src/images/cloudheavyrain.gif',
    'Shower rain': '../src/images/moonrain.gif',

    // Drizzle
    'Drizzle': '../src/images/cloudlightrain.gif',

    // Thunderstorm
    'Thunderstorm': '../src/images/monthunder.gif',
    'Thunderstorm with rain': '../src/images/cloundthunderrain.gif',

    // Snow
    'Snow': '../src/images/monsnow.gif',
    'Light snow': '../src/images/cloundsnow.gif',
    'Heavy snow': '../src/images/monsnow.gif',

    // Windy
    'Squall': '../src/images/surwindy.gif',
    'Tornado': '../src/images/surwindy.gif',

    // Fog/Mist
    'Mist': '../src/images/greycloud.gif',
    'Fog': '../src/images/greycloud.gif',
    'Haze': '../src/images/greycloud.gif',

    // Default
    'Default': '../src/images/greycloud.gif'
};

function updateWeatherGif(weatherData) {
    const weather = weatherData.list[0].weather[0];
    const main = weather.main;

    console.log('🔍 Current directory:', window.location.pathname);
    console.log('📁 Images folder should be at: ../images/');

    const gifPath = weatherGifs[main] || weatherGifs.Default;
    console.log('🎬 Trying to load:', gifPath);

    const weatherGifElement = document.getElementById('weather-animation');
    if (weatherGifElement) {
        // Test si l'image existe
        const img = new Image();
        img.onload = () => console.log('✅ GIF loaded successfully');
        img.onerror = () => console.log('❌ GIF failed to load');
        img.src = gifPath;

        weatherGifElement.src = gifPath;
    }
}

function updateWeatherUI(weatherData) {
    const weather = weatherData.list[0].weather[0];
    const main = weather.main;
    const gifPath = weatherGifs[main] || weatherGifs.Default;

    const weatherGifElement = document.getElementById('weather-animation');
    if (weatherGifElement) {
        weatherGifElement.src = gifPath;
    }

    const temp = Math.round(weatherData.list[0].main.temp);
    const tempElement = document.getElementById('temperature');
    if (tempElement) {
        tempElement.textContent = temp + '°C';
    }

    const cityName = weatherData.city.name;
    const cityTextElement = document.getElementById('city-text');
     if (cityTextElement) {
         cityTextElement.textContent = cityName;
     }

    console.log('🌡️ Temperature:', temp + '°C');
}