const apiKey = '9a57e1c48dab9fb1a1318a670517acff';
const city = 'Lokossa';
const country = 'BJ';
const units = 'metric';

const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&units=${units}&appid=${apiKey}`;
const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city},${country}&units=${units}&appid=${apiKey}`;

// Current weather
async function getCurrentWeather() {
  try {
    const response = await fetch(weatherUrl);
    const data = await response.json();

    document.querySelector('#weather-temp').textContent = `${Math.round(data.main.temp)}°C`;
    document.querySelector('#weather-desc').textContent = data.weather[0].description;
    document.querySelector('#weather-icon').src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    document.querySelector('#weather-icon').alt = data.weather[0].description;

  } catch (error) {
    console.error('Weather error:', error);
    document.querySelector('#weather-temp').textContent = 'Weather unavailable';
  }
}

// 3-day forecast
async function getForecast() {
  try {
    const response = await fetch(forecastUrl);
    const data = await response.json();

    const forecastContainer = document.querySelector('#forecast');
    forecastContainer.innerHTML = '';

    // Get one forecast per day (every 8th item = 24 hours)
    const dailyForecasts = data.list.filter((item, index) => index % 8 === 0).slice(0, 3);

    dailyForecasts.forEach(day => {
      const date = new Date(day.dt * 1000);
      const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });

      const forecastCard = document.createElement('div');
      forecastCard.classList.add('forecast-card');
      forecastCard.innerHTML = `
        <p class="forecast-day">${dayName}</p>
        <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png" alt="${day.weather[0].description}">
        <p class="forecast-temp">${Math.round(day.main.temp)}°C</p>
        <p class="forecast-desc">${day.weather[0].description}</p>
      `;
      forecastContainer.appendChild(forecastCard);
    });

  } catch (error) {
    console.error('Forecast error:', error);
    document.querySelector('#forecast').textContent = 'Forecast unavailable';
  }
}

getCurrentWeather();
getForecast();