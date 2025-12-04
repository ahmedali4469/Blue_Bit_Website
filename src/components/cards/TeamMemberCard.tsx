import { TeamMember } from "../../types/content";
export default function TeamMemberCard({ m }: { m: TeamMember }) {
  return (
    <div className="text-center">
      <img
        src={m.avatar}
        alt={m.name}
        className="w-28 h-28 rounded-full mx-auto object-cover shadow"
      />
      <h4 className="mt-3 font-semibold">{m.name}</h4>
      <div className="text-sm text-slate-500">{m.role}</div>
    </div>
  );
}
