import { Card, CardContent, CardDescription, CardHeader, CardTitle, PageHeader } from "@/components/ui";
import { RollCall } from "@/components/edutrone/roll-call";
import { AtRiskList } from "@/components/edutrone/widgets";
import { atRiskStudents, attendanceDaily, classes, students } from "@/lib/mock-data";
import { requireAccess } from "@/lib/auth/guard";

export const metadata = { title: "Attendance" };

function heatColor(rate: number | null) {
  if (rate === null) return "var(--surface-2)";
  // map 85..100 onto primary intensity; below 90 gets accent warning tint
  if (rate < 90) return "color-mix(in srgb, var(--brand-accent) 70%, transparent)";
  const t = (rate - 90) / 10;
  return `color-mix(in srgb, var(--brand-primary) ${Math.round(30 + t * 70)}%, transparent)`;
}

export default async function AttendancePage() {
  await requireAccess("attendance");
  // group into weeks (columns) Sun..Sat (rows)
  const weeks: (typeof attendanceDaily)[] = [];
  let current: typeof attendanceDaily = [];
  attendanceDaily.forEach((d) => {
    if (d.dow === 0 && current.length) {
      weeks.push(current);
      current = [];
    }
    current.push(d);
  });
  if (current.length) weeks.push(current);
  const schoolDays = attendanceDaily.filter((d) => d.rate !== null);
  const avg = Math.round((schoolDays.reduce((a, d) => a + (d.rate ?? 0), 0) / schoolDays.length) * 10) / 10;
  const roster = students.filter((s) => s.classIds.includes(classes[0].id)).slice(0, 18);

  return (
    <>
      <PageHeader title="Attendance" description="Quick roll call and attendance patterns across the last 90 days." />
      <div className="grid gap-4 xl:grid-cols-5">
        <div className="xl:col-span-2">
          <RollCall classes={classes.map((c) => ({ id: c.id, name: c.name, room: c.room }))} roster={roster.map((s) => ({ id: s.id, name: s.name }))} />
        </div>
        <div className="space-y-4 xl:col-span-3">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Attendance heatmap</CardTitle>
                <CardDescription>Daily school-wide rate · 90-day average {avg}%</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-1 overflow-x-auto pb-2">
                <div className="mr-1 grid grid-rows-7 gap-1 text-[10px] text-muted">
                  {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                    <span key={i} className="flex h-4 items-center">{d}</span>
                  ))}
                </div>
                {weeks.map((w, wi) => (
                  <div key={wi} className="grid grid-rows-7 gap-1">
                    {Array.from({ length: 7 }, (_, dow) => {
                      const d = w.find((x) => x.dow === dow);
                      if (!d) return <span key={dow} className="size-4" />;
                      return (
                        <span
                          key={dow}
                          className="size-4 rounded-[4px]"
                          style={{ background: heatColor(d.rate) }}
                          title={`${d.date}: ${d.rate === null ? "No school" : `${d.rate}%`}`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-3 text-xs text-muted">
                <span className="flex items-center gap-1.5"><span className="size-3 rounded-sm" style={{ background: heatColor(85) }} /> Below 90%</span>
                <span className="flex items-center gap-1.5"><span className="size-3 rounded-sm" style={{ background: heatColor(92) }} /> 90–95%</span>
                <span className="flex items-center gap-1.5"><span className="size-3 rounded-sm" style={{ background: heatColor(99) }} /> 95%+</span>
                <span className="flex items-center gap-1.5"><span className="size-3 rounded-sm" style={{ background: heatColor(null) }} /> No school</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Attendance concerns</CardTitle>
                <CardDescription>Students below 85% or trending down</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <AtRiskList students={atRiskStudents.filter((s) => s.attendance < 85)} limit={6} />
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
