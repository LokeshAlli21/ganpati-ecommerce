import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-50 px-4">
      <div className="text-center max-w-md">
        <p className="text-sm font-semibold tracking-widest text-orange-600 uppercase mb-2">
          404
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Page not found
        </h1>
        <p className="text-gray-600 mb-8">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back to shopping for Ganpati idols and decor.
        </p>
        <Link
          to="/"
          className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-medium px-6 py-3 rounded-lg transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}