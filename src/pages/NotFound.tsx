import React from "react";
import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section className="container mx-auto px-6 py-20 text-center">
      <h1 className="text-4xl font-bold">404 — Page Not Found</h1>
      <p className="mt-4">We couldn't find that page.</p>
      <Link
        to="/"
        className="mt-6 inline-block bg-indigo-600 text-white px-4 py-2 rounded"
      >
        Go Home
      </Link>
    </section>
  );
}
