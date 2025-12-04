import React, { useState } from "react";
import { FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);
  function subscribe(e: React.FormEvent) {
    e.preventDefault();
    if (email.includes("@")) {
      setOk(true);
      setEmail("");
    }
  }
  return (
    <footer className="bg-slate-900 text-white mt-12">
      <div className="container mx-auto px-6 py-12 grid md:grid-cols-3 gap-6">
        <div>
          <h3 className="text-xl font-bold">Bluebit IT</h3>
          <p className="mt-2 text-sm">
            Modern IT services & digital solutions.
          </p>
        </div>
        <div>
          <h4 className="font-semibold">Quick Links</h4>
          <ul className="mt-2 space-y-1 text-sm">
            <li>
              <a href="#" className="hover:underline">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Projects
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Newsletter</h4>
          <form onSubmit={subscribe} className="mt-2 flex gap-2">
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="px-3 py-2 rounded text-slate-800"
            />
            <button className="bg-indigo-600 px-3 py-2 rounded">
              Subscribe
            </button>
          </form>
          {ok && (
            <div className="mt-2 text-sm text-green-300">
              Subscribed — thanks!
            </div>
          )}
        </div>
      </div>
      <div className="border-t border-slate-800 text-center py-4 text-sm flex items-center justify-center gap-4">
        <FaTwitter />
        <FaLinkedin />
        <FaGithub />
        <div>© {new Date().getFullYear()} Bluebit IT. All rights reserved.</div>
      </div>
    </footer>
  );
}
