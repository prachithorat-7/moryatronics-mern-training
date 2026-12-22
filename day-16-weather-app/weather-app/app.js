
// Get HTML elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const status = document.getElementById("status");

const weatherResult = document.getElementById("weatherResult");
const cityName = document.getElementById("cityName");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const wind = document.getElementById("wind");
const forecast = document.getElementById("forecast");

// Weather code to description and icon
function getWeatherInfo(code) {
    if (code === 0) {
        return { text: "Clear Sky", icon: "☀️" };
    } else if (code <= 3) {
        return { text: "Partly Cloudy", icon: "⛅" };
    } else if (code === 45 || code === 48) {
        return { text: "Foggy", icon: "🌫️" };
    } else if (code >= 51 && code <= 67) {
        return { text: "Rain", icon: "🌧️" };
    } else if (code >= 71 && code <= 77) {
        return { text: "Snow", icon: "❄️" };
    } else if (code >= 80 && code <= 82) {
        return { text: "Rain Showers", icon: "🌦️" };
    } else if (code >= 85 && code <= 86) {
        return { text: "Snow Showers", icon: "🌨️" };
    } else if (code >= 95) {
        return { text: "Thunderstorm", icon: "⛈️" };
    } else {
        return { text: "Unknown Weather", icon: "🌡️" };
    }
}

// Search button event
searchBtn.addEventListener("click", searchWeather);

// Also search when Enter is pressed
cityInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchWeather();
    }
});

// Main search function
async function searchWeather() {
    const city = cityInput.value.trim();

    if (city === "") {
        status.textContent = "Please enter a city name.";
        weatherResult.classList.add("hidden");
        return;
    }

    status.textContent = "Loading weather...";
    weatherResult.classList.add("hidden");
    searchBtn.disabled = true;

    try {
        // Step 1: Get city coordinates
        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to find city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Please enter a valid city.");
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        // Step 2: Get weather forecast
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=7&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to fetch weather data.");
        }

        const weatherData = await weatherResponse.json();

        // Step 3: Display current weather
        displayWeather(location, weatherData);

        status.textContent = "";

        weatherResult.classList.remove("hidden");

    } catch (error) {
        status.textContent = error.message === "Failed to fetch"
            ? "Network error. Please check your internet connection."
            : error.message;

        weatherResult.classList.add("hidden");

        console.error("Weather Error:", error);

    } finally {
        searchBtn.disabled = false;
    }
}

// Display current weather and forecast
function displayWeather(location, data) {

    // City name
    cityName.textContent =
        location.name + ", " + location.country;

    // Current weather
    const current = data.current;
    const currentInfo = getWeatherInfo(current.weather_code);

    weatherIcon.textContent = currentInfo.icon;

    temperature.textContent =
        current.temperature_2m + " °C";

    condition.textContent = currentInfo.text;

    wind.textContent =
        current.wind_speed_10m + " km/h";

    // Seven-day forecast
    const daily = data.daily;

    forecast.innerHTML = "";

    for (let i = 0; i < daily.time.length; i++) {

        const info = getWeatherInfo(daily.weather_code[i]);

        const card = document.createElement("div");
        card.className = "forecast-card";

        card.innerHTML = `
            <p>${daily.time[i]}</p>
            <h2>${info.icon}</h2>
            <p>${info.text}</p>
            <p>Max: ${daily.temperature_2m_max[i]} °C</p>
            <p>Min: ${daily.temperature_2m_min[i]} °C</p>
        `;

        forecast.appendChild(card);
    }
}

// Load Pune weather when the page opens
cityInput.value = "Pune";
searchWeather();
