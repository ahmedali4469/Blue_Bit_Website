import React from "react";
import { Link } from "react-router-dom";
export default function ProjectCard({
  p,
}: {
  p: { id: string; title: string; img: string };
}) {
  return (
    <div className="card hover:shadow-lg transition-shadow">
      <img
        src={p.img}
        alt={p.title}
        className="w-full h-48 object-cover rounded-md mb-4"
      />
      <h4 className="font-semibold">{p.title}</h4>
      <Link
        to={`/projects/${p.id}`}
        className="text-indigo-600 text-sm mt-2 inline-block"
      >
        View details
      </Link>
    </div>
  );
}
