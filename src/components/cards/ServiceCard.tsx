import { Service } from "../../types/content";
export default function ServiceCard({ s }: { s: Service }) {
  return (
    <div className="p-6 bg-white rounded-lg shadow hover:translate-y-[-4px] transition-transform">
      <div className="text-indigo-600 font-bold">{s.title}</div>
      <p className="mt-2 text-sm text-slate-600">{s.description}</p>
    </div>
  );
}
