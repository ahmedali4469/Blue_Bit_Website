import React from "react";
import SectionHeader from "../components/ui/SectionHeader";
import services from "../constants/services";
import ServiceCard from "../components/cards/ServiceCard";

export default function Services() {
  return (
    <section className="container mx-auto px-6 py-12">
      <SectionHeader
        title="Advanced Solutions"
        subtitle="How we augment your business growth"
      />
      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s) => (
          <ServiceCard key={s.id} s={s} />
        ))}
      </div>
    </section>
  );
}
