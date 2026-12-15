import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-6xl font-bold text-amber-900 mb-4">404</h1>
      <p className="text-gray-600 mb-6">Page not found.</p>
      <Link
        to="/"
        className="bg-amber-900 hover:bg-amber-800 text-white px-6 py-2.5 rounded-full text-sm font-semibold"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;