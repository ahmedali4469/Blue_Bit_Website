import React from "react";
import Hero from "../components/home/Hero";
import SectionHeader from "../components/ui/SectionHeader";
import services from "../constants/services";
import projects from "../constants/projects";
import testimonials from "../constants/testimonials";
import team from "../constants/team";
import posts from "../constants/blog";
import ServiceCard from "../components/cards/ServiceCard";
import ProjectCard from "../components/cards/ProjectCard";
import TestimonialCard from "../components/cards/TestimonialCard";
import TeamMemberCard from "../components/cards/TeamMemberCard";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function Home() {
  return (
    <div>
      <Hero />

      <section className="container mx-auto px-6 py-12">
        <SectionHeader
          title="Services Overview"
          subtitle="We help you plan, build and scale digital products."
        />
        <div className="grid md:grid-cols-4 gap-6">
          {services.map((s) => (
            <ServiceCard key={s.id} s={s} />
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-12">
        <div className="container mx-auto px-6">
          <SectionHeader title="Recently Completed Creative Works" />
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((p) => (
              <ProjectCard
                key={p.id}
                p={{ id: p.id, title: p.title, img: p.thumbnail }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-12">
        <SectionHeader title="What Our Clients Say?" />
        <Swiper
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{ 768: { slidesPerView: 2 } }}
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <TestimonialCard t={t} />
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="bg-white py-12">
        <div className="container mx-auto px-6">
          <SectionHeader title="Meet the team behind our success" />
          <div className="grid md:grid-cols-3 gap-6 ">
            {team.map((m) => (
              <TeamMemberCard key={m.id} m={m} />
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-12">
        <SectionHeader title="Latest News From Our Blog" />
        <div className="grid md:grid-cols-2 gap-6">
          {posts.map((p) => (
            <div key={p.id} className="p-4 bg-white rounded shadow">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-40 object-cover rounded"
              />
              <h4 className="mt-3 font-semibold">{p.title}</h4>
              <p className="text-sm text-slate-500">{p.excerpt}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
