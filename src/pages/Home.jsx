import { useState } from "react";
import { getWeatherByCity } from "../api/weatherApi";
import Footer from "../components/Footer";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";

const initialWeather = {
  city: "Istanbul",
  temperature: 24,
  description: "Clear Sky",
  icon: "01d",

  details: {
    humidity: 65,
    wind: 12,
    feelsLike: 27,
    pressure: 1012,
    visibility: 10000,
  },

  sun: {
    sunrise: "06:02",
    sunset: "20:41",
  },
};

function Home({ favorites, setFavorites }) {
  const [weather, setWeather] = useState(initialWeather);
  const [city, setCity] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    const trimmedCity = city.trim();

    setError("");

    if (!trimmedCity) {
      setError("Please enter a city name.");
      return;
    }

    setIsLoading(true);
    try {
      const data = await getWeatherByCity(trimmedCity);
      setWeather(data);
    } catch (apiError) {
      console.error("Hava durumu alınamadı:", apiError);
      setError("City not found.");
    } finally {
      setIsLoading(false);
    }
  };

  const isFavorite = favorites.some(
    (favorite) => favorite.city === weather.city,
  );

  const handleToggleFavorite = () => {
    if (isFavorite) {
      setFavorites(
        favorites.filter((favorite) => favorite.city !== weather.city),
      );
    } else {
      setFavorites([...favorites, weather]);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header />

      <main className="flex-1 py-8">
        <SearchBar
          city={city}
          setCity={setCity}
          onSearch={handleSearch}
          isLoading={isLoading}
          error={error}
        />

        <WeatherCard
          weather={weather}
          isFavorite={isFavorite}
          onToggleFavorite={handleToggleFavorite}
        />
      </main>

      <Footer />
    </div>
  );
}

export default Home;
