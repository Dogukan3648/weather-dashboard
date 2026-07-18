import axios from "axios";

const API_URL = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

function capitalizeWords(text) {
  return text
    .split(" ")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

function formatTime(timestamp, timezoneOffset) {
  const date = new Date((timestamp + timezoneOffset) * 1000);

  return date.toLocaleTimeString("tr-TR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });
}
function formatCityName(cityName) {
  return cityName.replace(/ Province$/, "");
}
function transformWeatherData(data) {
  return {
    city: formatCityName(data.name),
    temperature: Math.round(data.main.temp),
    description: capitalizeWords(data.weather[0].description),
    icon: data.weather[0].icon,

    details: {
      humidity: data.main.humidity,
      wind: data.wind.speed,
      feelsLike: Math.round(data.main.feels_like),
      pressure: data.main.pressure,
      visibility: data.visibility,
    },

    sun: {
      sunrise: formatTime(data.sys.sunrise, data.timezone),
      sunset: formatTime(data.sys.sunset, data.timezone),
    },
  };
}

export async function getWeatherByCity(city) {
  const response = await axios.get(API_URL, {
    params: {
      q: city,
      appid: API_KEY,
      units: "metric",
    },
  });
  return transformWeatherData(response.data);
}
