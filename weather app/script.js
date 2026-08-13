document.getElementById("searchBtn").addEventListener("click", getWeather);

// Allow pressing 'Enter' key to trigger search
document.getElementById("cityInput").addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const weatherInfo = document.getElementById("weatherInfo");
    const errorMessage = document.getElementById("errorMessage");

    if (!city) return;

    // Reset UI display
    errorMessage.style.display = "none";
    weatherInfo.style.display = "none";

    try {
        // Step 1: Get latitude and longitude from city name
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            errorMessage.style.display = "block";
            return;
        }

        const location = geoData.results[0];
        const lat = location.latitude;
        const lon = location.longitude;

        // Step 2: Fetch weather using coordinates
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
        );
        const weatherData = await weatherResponse.json();

        // Step 3: Render values into HTML
        document.getElementById("cityName").innerText = `${location.name}, ${location.country || ''}`;
        document.getElementById("temperature").innerText = `${weatherData.current_weather.temperature}°C`;
        document.getElementById("windSpeed").innerText = `Wind Speed: ${weatherData.current_weather.windspeed} km/h`;

        weatherInfo.style.display = "block";
    } catch (error) {
        errorMessage.innerText = "Error fetching weather data.";
        errorMessage.style.display = "block";
    }
}