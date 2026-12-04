import { Plus } from "lucide-react";
import { Avatar, Badge, Card, CardContent, CardHeader, CardTitle, PageHeader, buttonVariants } from "@/components/ui";
import { classes, rooms, teacherById, teachers, timetable } from "@/lib/mock-data";
import { requireAccess } from "@/lib/auth/guard";
import { cn } from "@/lib/utils";

export const metadata = { title: "Classes & Schedule" };

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const slots = ["08:00", "09:15", "10:30", "12:30", "13:45"];
const tone = [
  "bg-primary/15 border-primary/40 text-foreground",
  "bg-accent/15 border-accent/40 text-foreground",
  "bg-success/15 border-success/40 text-foreground",
  "bg-surface-2 border-border text-foreground",
];

export default async function ClassesPage() {
  await requireAccess("classes");
  return (
    <>
      <PageHeader
        title="Classes & Schedule"
        description="Weekly timetable, room usage and teacher assignments."
        actions={
          <button className={buttonVariants({ size: "sm" })}>
            <Plus /> New class
          </button>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>Weekly timetable</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-separate border-spacing-1.5 text-sm">
            <thead>
              <tr>
                <th className="w-16 text-left text-xs font-medium text-muted">Time</th>
                {days.map((d) => (
                  <th key={d} className="text-left text-xs font-medium text-muted">{d}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {slots.map((slot) => (
                <tr key={slot}>
                  <td className="align-top text-xs text-muted">{slot}</td>
                  {days.map((_, di) => {
                    const c = timetable.find((t) => t.day === di && t.start === slot);
                    return (
                      <td key={di} className="h-20 align-top">
                        {c ? (
                          <div className={cn("h-full rounded-xl border p-2", tone[c.color])}>
                            <p className="font-medium leading-tight">{c.name}</p>
                            <p className="mt-0.5 text-xs text-muted">{c.room} · {teacherById(c.teacherId)?.name.split(" ").slice(-1)}</p>
                          </div>
                        ) : (
                          <div className="h-full rounded-xl border border-dashed border-border" />
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Classes & teacher assignment</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs text-muted">
                <tr>
                  <th className="py-2 font-medium">Class</th>
                  <th className="py-2 font-medium">Teacher</th>
                  <th className="py-2 font-medium">Room</th>
                  <th className="py-2 font-medium">Students</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {classes.map((c) => {
                  const t = teacherById(c.teacherId)!;
                  return (
                    <tr key={c.id}>
                      <td className="py-2.5">
                        <p className="font-medium">{c.name}</p>
                        <p className="text-xs text-muted">{c.subject}</p>
                      </td>
                      <td className="py-2.5">
                        <span className="flex items-center gap-2">
                          <Avatar name={t.name.replace(/^(Ms\.|Mr\.)\s/, "")} className="size-6 text-[10px]" /> {t.name}
                        </span>
                      </td>
                      <td className="py-2.5">{c.room}</td>
                      <td className="py-2.5">{c.students}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Rooms</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {rooms.map((r) => {
              const used = timetable.filter((t) => t.room === r).length;
              const pct = Math.round((used / 25) * 100);
              return (
                <div key={r}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>{r}</span>
                    <span className="text-muted">{used} sessions · {pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-surface-2">
                    <div className="h-2 rounded-full bg-primary" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
            <div className="pt-2">
              <p className="mb-2 text-xs text-muted">Teachers</p>
              <div className="flex flex-wrap gap-1.5">
                {teachers.map((t) => (
                  <Badge key={t.id}>{t.name}</Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
