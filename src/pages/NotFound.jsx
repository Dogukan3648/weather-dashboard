import { Link } from "react-router";

function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <section className="text-center">
        <p className="text-lg font-semibold text-blue-600">404</p>

        <h1 className="mt-2 text-4xl font-bold text-slate-900">
          Page Not Found
        </h1>
        <p className="mt-4 text-slate-600">
          The page you are looking for does not exist.
        </p>

        <Link
          to="/"
          className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-3 
          font-semibold text-white transition hover:bg-blue-700"
        >
          Back to Home
        </Link>
      </section>
    </main>
  );
}

export default NotFound;
