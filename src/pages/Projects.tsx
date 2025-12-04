import React from "react";
import SectionHeader from "../components/ui/SectionHeader";
import projects from "../constants/projects";
import ProjectCard from "../components/cards/ProjectCard";

export default function Projects() {
  return (
    <section className="container mx-auto px-6 py-12">
      <SectionHeader
        title="Our Projects"
        subtitle="Selected works and case studies"
      />
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <ProjectCard
            key={p.id}
            p={{ id: p.id, title: p.title, img: p.thumbnail }}
          />
        ))}
      </div>
    </section>
  );
}
