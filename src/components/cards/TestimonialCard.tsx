import { Testimonial } from "../../types/content";
export default function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="card">
      <p className="text-slate-700 italic">"{t.quote}"</p>
      <div className="mt-4 flex items-center gap-3">
        <img
          src={t.avatar}
          alt={t.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <div className="font-semibold">{t.name}</div>
          <div className="text-sm text-slate-500">
            {t.role} — {t.company}
          </div>
        </div>
      </div>
    </div>
  );
}
