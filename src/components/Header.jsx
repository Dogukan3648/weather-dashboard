import { NavLink } from "react-router";
import { FaHome, FaStar } from "react-icons/fa";

function Header() {
  return (
    <header className="border-b border-slate-200 py-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Weather Dashboard
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Search for any city to get the latest weather conditions and
            forecast.
          </p>
        </div>
        <nav className="flex items-center justify-center gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-md px-3 py-2 font-medium transition ${
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-slate-600 hover:bg-slate-100 hover:text-blue-600"
              }`
            }
          >
            <FaHome />
            Home
          </NavLink>

          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-md px-3 py-2 font-medium transition ${
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-slate-600 hover:bg-slate-100 hover:text-blue-600"
              }`
            }
          >
            <FaStar />
            Favorites
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
export default Header;
