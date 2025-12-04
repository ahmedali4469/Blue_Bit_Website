import React from "react";
import { motion } from "framer-motion";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="hero-gradient text-white py-24">
      <div className="container mx-auto px-6">
        <div className="md:flex items-center gap-10">
          <div className="md:w-1/2">
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-extrabold leading-tight"
            >
              Empowering Your Vision with Cutting-Edge Software Solutions
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-4 text-lg max-w-xl"
            >
              Delivering modern, scalable and reliable software solutions to
              grow your business.
            </motion.p>
            <div className="mt-6 flex gap-3">
              <Button className="bg-white text-indigo-700">Contact Us</Button>
              <a
                href="/services"
                className="inline-flex items-center px-4 py-2 rounded border border-white/30"
              >
                Our Services
              </a>
            </div>

            {/* <div className="mt-8 grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="text-2xl font-bold">3K+</div>
                <div className="text-sm">Projects</div>
              </div>
              <div>
                <div className="text-2xl font-bold">1.5K</div>
                <div className="text-sm">Clients</div>
              </div>
              <div>
                <div className="text-2xl font-bold">10+</div>
                <div className="text-sm">Years</div>
              </div>
            </div> */}
          </div>

          <motion.div
            initial={{ scale: 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="md:w-1/2"
          >
            <img
              src="/src/assets/images/p-1.jpg"
              alt="hero"
              className="rounded-lg shadow-lg"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
