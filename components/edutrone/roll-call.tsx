"use client";

import { useState } from "react";
import { Check, Clock, X } from "lucide-react";
import { Avatar, Button, Card, CardContent, CardHeader, CardTitle, Select } from "@/components/ui";
import { cn } from "@/lib/utils";

type Status = "present" | "late" | "absent";
const options: { value: Status; label: string; icon: typeof Check; cls: string }[] = [
  { value: "present", label: "Present", icon: Check, cls: "bg-success text-white" },
  { value: "late", label: "Late", icon: Clock, cls: "bg-accent text-on-accent" },
  { value: "absent", label: "Absent", icon: X, cls: "bg-danger text-white" },
];

export function RollCall({ classes, roster }: { classes: { id: string; name: string; room: string }[]; roster: { id: string; name: string }[] }) {
  const [classId, setClassId] = useState(classes[0]?.id);
  const [marks, setMarks] = useState<Record<string, Status>>({});
  const [saved, setSaved] = useState(false);
  const counts = { present: 0, late: 0, absent: 0 } as Record<Status, number>;
  Object.values(marks).forEach((s) => counts[s]++);

  return (
    <Card>
      <CardHeader className="flex-col items-stretch gap-3">
        <div className="flex items-center justify-between">
          <CardTitle>Quick roll call</CardTitle>
          <span className="text-xs text-muted" suppressHydrationWarning>{new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}</span>
        </div>
        <Select value={classId} onChange={(e) => { setClassId(e.target.value); setMarks({}); setSaved(false); }} aria-label="Class">
          {classes.map((c) => (
            <option key={c.id} value={c.id}>{c.name} · {c.room}</option>
          ))}
        </Select>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setMarks(Object.fromEntries(roster.map((s) => [s.id, "present" as Status])))}>
            Mark all present
          </Button>
          <span className="ml-auto self-center text-xs text-muted">
            {counts.present} present · {counts.late} late · {counts.absent} absent
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="divide-y divide-border">
          {roster.map((s) => (
            <li key={s.id} className="flex items-center gap-3 py-2">
              <Avatar name={s.name} />
              <span className="flex-1 truncate text-sm">{s.name}</span>
              <div className="flex gap-1" role="radiogroup" aria-label={`Attendance for ${s.name}`}>
                {options.map((o) => {
                  const active = marks[s.id] === o.value;
                  return (
                    <button
                      key={o.value}
                      role="radio"
                      aria-checked={active}
                      aria-label={o.label}
                      onClick={() => { setMarks((m) => ({ ...m, [s.id]: o.value })); setSaved(false); }}
                      className={cn(
                        "inline-flex size-9 items-center justify-center rounded-xl border border-border",
                        active ? o.cls : "text-muted hover:bg-surface-2",
                      )}
                    >
                      <o.icon className="size-4" />
                    </button>
                  );
                })}
              </div>
            </li>
          ))}
        </ul>
        <Button className="mt-4 w-full" disabled={Object.keys(marks).length < roster.length} onClick={() => setSaved(true)}>
          {saved ? "Saved ✓ — absence alerts queued for guardians" : `Submit roll call (${Object.keys(marks).length}/${roster.length})`}
        </Button>
      </CardContent>
    </Card>
  );
}
