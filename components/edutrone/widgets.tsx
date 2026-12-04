import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Award, CalendarCheck, ClipboardCheck, GraduationCap, TriangleAlert, UserPlus, Users } from "lucide-react";
import { Avatar, Badge, Card } from "@/components/ui";
import type { Student } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const kpiIcons = {
  enrollments: UserPlus,
  active: Users,
  attendance: CalendarCheck,
  completion: ClipboardCheck,
  grade: GraduationCap,
  risk: TriangleAlert,
} as const;

export function KpiCard({
  k,
}: {
  k: { key: string; label: string; value: string; delta: string; positive: boolean; hint: string };
}) {
  const Icon = kpiIcons[k.key as keyof typeof kpiIcons] ?? Award;
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-muted">{k.label}</p>
        <span
          className={cn(
            "inline-flex size-8 items-center justify-center rounded-lg",
            k.key === "risk" ? "bg-danger/15 text-danger-text" : "bg-primary/15 text-primary-text",
          )}
        >
          <Icon className="size-4" />
        </span>
      </div>
      <p className="mt-2 font-heading text-2xl font-semibold">{k.value}</p>
      <p className={cn("mt-1 flex items-center gap-1 text-xs", k.positive ? "text-success-text" : "text-danger-text")}>
        {k.positive ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
        {k.delta} <span className="text-muted">{k.hint}</span>
      </p>
    </Card>
  );
}

export function RiskBadge({ score }: { score: number }) {
  const tone = score >= 60 ? "danger" : score >= 35 ? "accent" : "success";
  const label = score >= 60 ? "High" : score >= 35 ? "Medium" : "Low";
  return (
    <Badge tone={tone}>
      {label} · {score}
    </Badge>
  );
}

export function AtRiskList({ students, limit = 6 }: { students: Student[]; limit?: number }) {
  return (
    <ul className="divide-y divide-border">
      {students.slice(0, limit).map((s) => (
        <li key={s.id} className="flex items-center gap-3 py-3">
          <Avatar name={s.name} />
          <div className="min-w-0 flex-1">
            <Link href={`/dashboard/gradebook?student=${s.id}`} className="block truncate text-sm font-medium hover:underline">
              {s.name}
            </Link>
            <p className="truncate text-xs text-muted">{s.riskReasons.join(" · ") || "Multiple small signals"}</p>
          </div>
          <RiskBadge score={s.riskScore} />
        </li>
      ))}
    </ul>
  );
}

/** Celebration chip — sunshine highlight for achievements. */
export function Achievement({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-on-accent">
      <Award className="size-3.5" /> {children}
    </span>
  );
}
