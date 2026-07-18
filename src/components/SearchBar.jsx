function SearchBar({ city, setCity, onSearch, isLoading, error }) {
  const handleChange = (event) => {
    setCity(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch();
  };
  return (
    <section className="mx-auto max-w-5xl px-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:flex-row">
        <label htmlFor="city" className="sr-only">
          Search City
        </label>

        <input
          id="city"
          value={city}
          onChange={handleChange}
          type="search"
          disabled={isLoading}
          placeholder="Enter city name..."
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "city-error" : undefined}
          className={`
            flex-1 rounded-lg border px-4 py-3
            transition
            focus:outline-none
            focus:ring-2
            disabled:cursor-not-allowed
            disabled:bg-slate-100
    ${
      error
        ? "border-red-400 focus:border-red-500 focus:ring-red-200"
        : "border-slate-300 focus:border-blue-500 focus:ring-blue-200"
    }
  `}
        />

        <button
          type="submit"
          disabled={isLoading}
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700
          disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-blue-600"
        >
          {isLoading ? "Searching..." : "Search"}
        </button>
      </form>
      {error && (
        <p className="mt-2 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}

export default SearchBar;
