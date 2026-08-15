import type { ConditionGrade } from "@/lib/site";

export default function ConditionBadge({ grade }: { grade: ConditionGrade }) {
  return (
    <span
      className="badge border-line bg-paper"
      style={{ color: grade.color }}
    >
      <span className="badge-dot" style={{ backgroundColor: grade.color }} />
      {grade.label}
    </span>
  );
}
