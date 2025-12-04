import React from "react";
import { useParams, Link } from "react-router-dom";
import projects from "../constants/projects";
import ProjectCard from "../components/cards/ProjectCard";

export default function ProjectDetails() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id) || projects[0];
  const related = projects.filter((p) => project.relatedIds?.includes(p.id));

  return (
    <section className="container mx-auto px-6 py-12">
      <nav className="text-sm text-slate-500 mb-4">
        <Link to="/projects" className="hover:underline">
          Projects
        </Link>{" "}
        / <span className="text-slate-700">{project.title}</span>
      </nav>
      <h1 className="text-3xl font-bold mb-4">{project.title}</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <img
            src={project.heroImage || project.thumbnail}
            alt={project.title}
            className="w-full h-64 object-cover rounded mb-4"
          />
          <p className="text-slate-700">{project.overview}</p>
          <h4 className="mt-4 font-semibold">Features</h4>
          <ul className="list-disc list-inside text-slate-600">
            {project.features?.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>

        <aside className="p-6 bg-gray-50 rounded">
          <h4 className="font-semibold">Project Details</h4>
          <ul className="mt-2 text-sm text-slate-600 space-y-2">
            <li>
              <strong>Client:</strong> {project.client}
            </li>
            <li>
              <strong>Location:</strong> {project.location}
            </li>
            <li>
              <strong>Duration:</strong> {project.duration}
            </li>
            <li>
              <strong>Tech:</strong> {project.technologies?.join(", ")}
            </li>
          </ul>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <h3 className="text-xl font-semibold mb-4">Related Projects</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((r) => (
              <ProjectCard
                key={r.id}
                p={{ id: r.id, title: r.title, img: r.thumbnail }}
              />
            ))}
          </div>
        </section>
      )}
    </section>
  );
}
