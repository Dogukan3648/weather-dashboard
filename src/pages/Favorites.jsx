import Footer from "../components/Footer";
import Header from "../components/Header";
import { FaStar } from "react-icons/fa";

function Favorites({ favorites, setFavorites }) {
  const handleRemoveFavorite = (city) => {
    setFavorites((prevFavorites) =>
      prevFavorites.filter((favorite) => favorite.city !== city),
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header />

      <main className="flex-1 py-8">
        <section className="mx-auto max-w-5xl px-4">
          <div className="mb-8 flex items-center gap-3">
            <FaStar className="text-yellow-500" />

            <h1 className="text-3xl font-bold text-slate-900">
              Favorite Cities
            </h1>
          </div>
          {favorites.length === 0 ? (
            <div className="mt-8 rounded-2xl bg-white p-8 text-center shadow-md">
              <p className="text-slate-600">No favorite cities yet.</p>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {favorites.map((favorite) => {
                const iconUrl = `https://openweathermap.org/img/wn/${favorite.icon}@2x.png`;
                return (
                  <article
                    key={favorite.city}
                    className="rounded-2xl bg-white p-5 shadow-md"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">
                          {favorite.city}
                        </h2>

                        <p className="mt-1 text-slate-600">
                          {favorite.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveFavorite(favorite.city)}
                        className="rounded-full p-2 text-2xl text-yellow-500 transition hover:scale-110 hover:bg-yellow-50"
                        aria-label={`Remove ${favorite.city} from favorites`}
                      >
                        <FaStar />
                      </button>
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                      <img
                        src={iconUrl}
                        alt={favorite.description}
                        className="h-16 w-16"
                      />

                      <p className="text-4xl font-bold text-blue-600">
                        {favorite.temperature}°C
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Favorites;
