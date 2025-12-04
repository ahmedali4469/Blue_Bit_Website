import React from "react";
import SectionHeader from "../components/ui/SectionHeader";
import services from "../constants/services";
import ServiceCard from "../components/cards/ServiceCard";

export default function About() {
  return (
    <section className="container mx-auto px-6 py-12">
      <div className="hero-gradient rounded-lg p-10 text-white mb-8">
        <h1 className="text-3xl font-bold">About Bluebit IT</h1>
        <p className="mt-2 max-w-2xl">
          We are a full-service digital agency building modern products and
          experiences.
        </p>
      </div>

      <SectionHeader title="Our Services" />
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {services.map((s) => (
          <ServiceCard key={s.id} s={s} />
        ))}
      </div>

      <SectionHeader title="Why Choose Us" />
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h4 className="font-semibold">One Stop Solution</h4>
          <p className="mt-2 text-slate-600">
            From design to deployment we handle the whole cycle.
          </p>
        </div>
        <div className="card">
          <h4 className="font-semibold">Trusted Process</h4>
          <ul className="list-disc list-inside mt-2 text-slate-600">
            <li>User-centered design</li>
            <li>Agile development</li>
            <li>Continuous delivery</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
