let cityName = document.querySelector(".weather_city");
let dateTime = document.querySelector(".weather_date_time");
let w_forecast = document.querySelector(".weather_forecast");
let w_icon = document.querySelector(".weather_icon");
let w_temperature = document.querySelector(".weather_temperature");
let w_minTem = document.querySelector(".weather_min");
let w_maxTem = document.querySelector(".weather_max");
let w_feelsLike = document.querySelector(".weather_feelsLike");
let w_humidity = document.querySelector(".weather_humidity");
let w_wind = document.querySelector(".weather_wind");
let w_pressure = document.querySelector(".weather_pressure");
let citySearch = document.querySelector(".weather_search");
let city = "karnal";

// Country name formatter
function getCountryName(code) {
  return new Intl.DisplayNames(["en"], { type: "region" }).of(code);
}

// search by city
citySearch.addEventListener("submit", (e) => {
  e.preventDefault();
  let cityInput = document.querySelector(".city_name");
  if (cityInput.value.trim() !== "") {
    city = cityInput.value.trim();
    getweatherdata();
    city = cityInput.value = "";
  }
});

// Fetch weather data
const getweatherdata = async () => {
  const apiKey = "6e4e0f8acf2bdfc2ab24e34e2f4bb8a1";
  const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const res = await fetch(weatherUrl);
    const data = await res.json();
    console.log(data);

    const { main, name, weather, wind, sys, dt } = data;

    cityName.innerHTML = `${name}, ${getCountryName(sys.country)}`;
    dateTime.innerHTML = getDateTime(dt);
    w_temperature.innerHTML = `${main.temp.toFixed(1)}°C`;
    w_minTem.innerHTML = `Min: ${main.temp_min.toFixed(1)}°C`;
    w_maxTem.innerHTML = `Max: ${main.temp_max.toFixed(1)}°C`;
    w_feelsLike.innerHTML = `Feels like: ${main.feels_like.toFixed(1)}°C`;
    w_humidity.innerHTML = `Humidity: ${main.humidity}%`;
    w_pressure.innerHTML = `Pressure: ${main.pressure} hPa`;
    w_wind.textContent = `Wind: ${wind.speed} m/s`;
    w_forecast.innerHTML = weather[0].main;
    w_icon.innerHTML = `<img src="http://openweathermap.org/img/wn/${weather[0].icon}@4x.png" alt="weather icon"/>`;
  } catch (error) {
    console.error("Error fetching weather data:", error);
  }
};

// get Date - Time
function getDateTime(dt) {
  const curDate = new Date(dt * 1000);
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };
  const formatter = new Intl.DateTimeFormat("en-US", options);
  return formatter.format(curDate);
}

window.addEventListener("DOMContentLoaded", getweatherdata);
