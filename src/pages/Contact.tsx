import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    phone: "",
    interest: "General",
  });
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(
    null
  );

  function handle(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email.includes("@") || !form.message) {
      setStatus({
        ok: false,
        msg: "Please fill Name, valid Email and Message.",
      });
      return;
    }
    setStatus({ ok: true, msg: "Message sent. We will contact you soon." });
    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
      phone: "",
      interest: "General",
    });
  }

  return (
    <section className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <form onSubmit={submit} className="bg-white p-6 rounded shadow">
          <input
            name="name"
            value={form.name}
            onChange={handle}
            placeholder="Your name"
            className="w-full p-3 border rounded mb-3"
          />
          <input
            name="email"
            value={form.email}
            onChange={handle}
            placeholder="Email"
            className="w-full p-3 border rounded mb-3"
          />
          <input
            name="subject"
            value={form.subject}
            onChange={handle}
            placeholder="Subject"
            className="w-full p-3 border rounded mb-3"
          />
          <input
            name="phone"
            value={form.phone}
            onChange={handle}
            placeholder="Phone (optional)"
            className="w-full p-3 border rounded mb-3"
          />
          <select
            name="interest"
            value={form.interest}
            onChange={handle}
            className="w-full p-3 border rounded mb-3"
            title="Interest"
          >
            <option>General</option>
            <option>Web Development</option>
            <option>Design</option>
            <option>Mobile App</option>
          </select>
          <textarea
            name="message"
            value={form.message}
            onChange={handle}
            placeholder="Message"
            className="w-full p-3 border rounded mb-3"
            rows={6}
          />
          <button className="bg-indigo-600 text-white px-4 py-2 rounded">
            Send Message
          </button>
          {status && (
            <div
              className={
                "mt-3 text-sm " +
                (status.ok ? "text-green-600" : "text-red-600")
              }
            >
              {status.msg}
            </div>
          )}
        </form>

        <div>
          <div className="p-6 bg-indigo-50 rounded">
            <h4 className="font-semibold">Contact Details</h4>
            <p className="mt-2 text-sm">Phone: +92 123-456-789</p>
            <p className="mt-1 text-sm">Email: Info.@Bluebit.com</p>
            <p className="mt-1 text-sm">
              Address: 123 Business Street, akistan
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
