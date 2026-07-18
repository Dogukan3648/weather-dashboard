import { FaRegStar, FaStar } from "react-icons/fa";
import WeatherInfo from "./WeatherInfo";

function WeatherCard({ weather, isFavorite, onToggleFavorite }) {
  const {
    city,
    temperature,
    description,
    icon,
    details: { humidity, wind, feelsLike, pressure, visibility },
    sun: { sunrise, sunset },
  } = weather;

  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  const weatherDetails = [
    { label: "Humidity", value: `${humidity}%` },
    { label: "Wind", value: `${wind} m/s` },
    { label: "Feels Like", value: `${feelsLike}°C` },
    { label: "Pressure", value: `${pressure} hPa` },
    { label: "Visibility", value: `${visibility / 1000} km` },
    { label: "Sunrise", value: sunrise },
    { label: "Sunset", value: sunset },
  ];

  return (
    <section className="mx-auto mt-8 max-w-5xl px-4">
      <div className="rounded-2xl bg-white p-6 shadow-md">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex w-full items-start justify-between sm:flex-1">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">{city}</h2>
              <p className="mt-2 text-slate-600">{description}</p>
            </div>

            <button
              type="button"
              onClick={onToggleFavorite}
              className="rounded-full p-2 text-3xl text-yellow-500 transition hover:scale-110 hover:bg-yellow-50"
              aria-label={
                isFavorite ? "Remove from favorites" : "Add to favorites"
              }
            >
              {isFavorite ? <FaStar /> : <FaRegStar />}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <img src={iconUrl} alt={description} className="h-16 w-16" />

            <p className="text-5xl font-bold text-blue-600">{temperature}°C</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-slate-200 pt-6 md:grid-cols-3">
          {weatherDetails.map((item) => (
            <WeatherInfo
              key={item.label}
              label={item.label}
              value={item.value}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default WeatherCard;
