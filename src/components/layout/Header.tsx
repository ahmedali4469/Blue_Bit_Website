import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { HiMenu } from "react-icons/hi";
import { motion } from "framer-motion";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="backdrop-blur sticky top-0 z-40 bg-white/80 border-b">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src="" alt="" className="w-10 h-10 rounded" />
          <span className="font-bold text-lg">Bluebit IT</span>
        </Link>

        <nav className="hidden md:flex gap-6 items-center">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-indigo-600 font-semibold"
                : "hover:text-indigo-600"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? "text-indigo-600 font-semibold"
                : "hover:text-indigo-600"
            }
          >
            About
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) =>
              isActive
                ? "text-indigo-600 font-semibold"
                : "hover:text-indigo-600"
            }
          >
            Services
          </NavLink>
          <NavLink
            to="/projects"
            className={({ isActive }) =>
              isActive
                ? "text-indigo-600 font-semibold"
                : "hover:text-indigo-600"
            }
          >
            Projects
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive
                ? "text-indigo-600 font-semibold"
                : "hover:text-indigo-600"
            }
          >
            Contact
          </NavLink>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            to="/contact"
            className="hidden md:inline-flex bg-indigo-600 text-white px-4 py-2 rounded-md"
          >
            Let's Talk
          </Link>
          <button
            className="md:hidden p-2"
            onClick={() => setOpen((v) => !v)}
            aria-label="menu"
          >
            <HiMenu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="md:hidden bg-white border-t"
        >
          <div className="px-6 py-4 flex flex-col gap-3">
            <NavLink to="/" onClick={() => setOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/about" onClick={() => setOpen(false)}>
              About
            </NavLink>
            <NavLink to="/services" onClick={() => setOpen(false)}>
              Services
            </NavLink>
            <NavLink to="/projects" onClick={() => setOpen(false)}>
              Projects
            </NavLink>
            <NavLink to="/contact" onClick={() => setOpen(false)}>
              Contact
            </NavLink>
          </div>
        </motion.div>
      )}
    </header>
  );
}
