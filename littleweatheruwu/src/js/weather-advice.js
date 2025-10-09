const weatherAdvice = {
    rain: [
        "It's giving wet. Umbrella if you care.",
        "Rain. So anyway.",
        "Water falling from sky, more at 11.",
        "It's moist outside. Do with that what you will."
    ],
    temperatureDrop: [
        "Temp drop. Jacket or suffer, idc.",
        "Getting chilly. Hoodie weather maybe?",
        "Temperature is flop era. Layer up.",
        "Cooler temps. Basic but necessary info."
    ],
    cold: [
        "It's cold. Not slay.",
        "Freezing. Winter is that girl I guess.",
        "Actually chilly. Who asked?",
        "Cold. Wear clothes or don't, not my problem."
    ],
    hot: [
        "Hot. As if.",
        "It's warm. Groundbreaking.",
        "Temperature is main character today.",
        "Sun's out. Whatever."
    ],
    windy: [
        "Windy. Hair disaster incoming.",
        "Breezy. It's giving mess.",
        "Wind. Annoying but true.",
        "Gusty. Good luck with that."
    ],
    clouds: [
        "Cloudy. As usual.",
        "Gray skies. How original.",
        "Overcast. What else is new.",
        "Clouds. Groundbreaking weather."
    ],
    default: [
        "Weather is existing. Period.",
        "Forecast: it's a day.",
        "The sky is doing things. Noted.",
        "Another weather moment. Anyways."
    ]
};

const getRandomAdvice = (type) => {
    const options = weatherAdvice[type] || weatherAdvice.default;
    return options[Math.floor(Math.random() * options.length)];
};

const generateDailyAdvice = (weatherData) => {
    const todayData = weatherData.list.slice(0, 8);
    const temps = todayData.map(item => item.main.temp);
    const maxTemp = Math.max(...temps);
    const minTemp = Math.min(...temps);
    const conditions = todayData.map(item => item.weather[0].main);

    const advice = [];

    if (conditions.includes('Clouds')) {
        advice.push(getRandomAdvice('clouds'));
    }
    if (conditions.includes('Rain') || conditions.includes('Drizzle')) {
        advice.push(getRandomAdvice('rain'));
    }
    if (maxTemp - minTemp > 6) {
        advice.push(getRandomAdvice('temperatureDrop'));
    }
    if (minTemp < 10) {
        advice.push(getRandomAdvice('cold'));
    }
    if (maxTemp > 25) {
        advice.push(getRandomAdvice('hot'));
    }
    const windy = todayData.some(item => item.wind.speed > 6);
    if (windy) {
        advice.push(getRandomAdvice('windy'));
    }
    if (advice.length === 0) {
        advice.push(getRandomAdvice('default'));
    }
    return advice.join(' ');
};

window.WeatherAdvice = {
    generateDailyAdvice
};