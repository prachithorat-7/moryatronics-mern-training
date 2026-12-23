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

// Day 17 HTML elements
const recentSearches = document.getElementById("recentSearches");
const unitToggle = document.getElementById("unitToggle");
const loader = document.getElementById("loader");
const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");


// APPLICATION VARIABLES


let currentUnit = "C";
let lastWeatherData = null;
let lastLocation = null;

// Get recent cities from LocalStorage
let recentCities =
    JSON.parse(localStorage.getItem("recentCities")) || [];


// WEATHER CODE TO DESCRIPTION AND ICON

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


// CELSIUS AND FAHRENHEIT CONVERSION

function convertTemperature(celsius) {

    if (currentUnit === "F") {
        return (celsius * 9 / 5) + 32;
    }

    return celsius;
}

function formatTemperature(value) {

    return `${Math.round(convertTemperature(value))} °${currentUnit}`;
}


// RECENT SEARCHES - LOCAL STORAGE

function saveRecentCity(city) {

    // Remove duplicate city
    recentCities = recentCities.filter(
        item => item.toLowerCase() !== city.toLowerCase()
    );

    // Add latest city at the beginning
    recentCities.unshift(city);

    // Keep only last 5 cities
    recentCities = recentCities.slice(0, 5);

    // Save in LocalStorage
    localStorage.setItem(
        "recentCities",
        JSON.stringify(recentCities)
    );

    displayRecentCities();
}


// Display recent city chips
function displayRecentCities() {

    recentSearches.innerHTML = "";

    if (recentCities.length === 0) {

        recentSearches.innerHTML =
            "<p>No recent searches yet.</p>";

        return;
    }

    recentCities.forEach(city => {

        const button = document.createElement("button");

        button.textContent = city;
        button.className = "city-chip";
        button.type = "button";

        button.addEventListener("click", function () {

            cityInput.value = city;
            searchWeather();

        });

        recentSearches.appendChild(button);
    });
}


// SEARCH BUTTON EVENT

searchBtn.addEventListener("click", searchWeather);


// Search when Enter is pressed
cityInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchWeather();
    }
});

// MAIN WEATHER SEARCH FUNCTION

async function searchWeather() {

    const city = cityInput.value.trim();

    if (city === "") {

        status.textContent = "Please enter a city name.";
        weatherResult.classList.add("hidden");

        return;
    }

    // Show loading spinner
    loader.classList.remove("hidden");

    status.textContent = "";
    weatherResult.classList.add("hidden");

    searchBtn.disabled = true;

    try {

        // STEP 1: GET CITY COORDINATES

        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to find city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {

            throw new Error(
                "City not found. Please enter a valid city."
            );
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;


        // STEP 2: GET WEATHER FORECAST

        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=7&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to fetch weather data.");
        }

        const weatherData = await weatherResponse.json();


        // STEP 3: SAVE WEATHER DATA

        lastWeatherData = weatherData;
        lastLocation = location;


        // STEP 4: DISPLAY WEATHER

        displayWeather(location, weatherData);

        status.textContent = "";

        weatherResult.classList.remove("hidden");


        // STEP 5: SAVE RECENT SEARCH

        saveRecentCity(location.name);

    } catch (error) {

        status.textContent =
            error.message === "Failed to fetch"
                ? "Network error. Please check your internet connection."
                : error.message;

        weatherResult.classList.add("hidden");

        console.error("Weather Error:", error);

    } finally {

        // Hide loading spinner
        loader.classList.add("hidden");

        searchBtn.disabled = false;
    }
}

// DISPLAY CURRENT WEATHER AND FORECAST

function displayWeather(location, data) {

    // City name
    cityName.textContent =
        location.name + ", " + location.country;


    // CURRENT WEATHER

    const current = data.current;

    const currentInfo = getWeatherInfo(current.weather_code);

    weatherIcon.textContent = currentInfo.icon;

    temperature.textContent =
        formatTemperature(current.temperature_2m);

    condition.textContent = currentInfo.text;

    wind.textContent =
        current.wind_speed_10m + " km/h";


    // FEELS LIKE TEMPERATURE

    feelsLike.textContent =
        "Feels Like: " +
        formatTemperature(current.apparent_temperature);


    // HUMIDITY

    humidity.textContent =
        current.relative_humidity_2m + "%";


    // 7-DAY FORECAST

    const daily = data.daily;

    forecast.innerHTML = "";

    for (let i = 0; i < daily.time.length; i++) {

        const info = getWeatherInfo(daily.weather_code[i]);

        const maxTemp = formatTemperature(
            daily.temperature_2m_max[i]
        );

        const minTemp = formatTemperature(
            daily.temperature_2m_min[i]
        );

        const date = new Date(
            daily.time[i] + "T12:00:00"
        );

        const day = date.toLocaleDateString("en-US", {
            weekday: "short"
        });

        const card = document.createElement("div");

        card.className = "forecast-card";

        card.innerHTML = `
            <p>${day}</p>
            <h2>${info.icon}</h2>
            <p>${info.text}</p>
            <p>Max: ${maxTemp}</p>
            <p>Min: ${minTemp}</p>
        `;

        forecast.appendChild(card);
    }
}


// CELSIUS / FAHRENHEIT TOGGLE EVENT

unitToggle.addEventListener("click", function() {

    // Change temperature unit
    currentUnit = currentUnit === "C" ? "F" : "C";

    // Update button text
    unitToggle.textContent =
        currentUnit === "C"
            ? "Switch to °F"
            : "Switch to °C";

    // Display updated temperatures
    if (lastWeatherData && lastLocation) {

        displayWeather(lastLocation, lastWeatherData);
    }
});



// INITIALIZE APPLICATION

// Display saved recent searches
displayRecentCities();

// Load Pune weather when page opens
cityInput.value = "Pune";

searchWeather();
