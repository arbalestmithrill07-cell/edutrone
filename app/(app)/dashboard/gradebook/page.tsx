import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Avatar, Badge, Card, CardContent, CardDescription, CardHeader, CardTitle, PageHeader, Progress, buttonVariants } from "@/components/ui";
import { GradeTrendChart, SimpleBar } from "@/components/edutrone/charts";
import { RiskBadge } from "@/components/edutrone/widgets";
import { assignments, classById, gradeDistribution, gradeTrend, students } from "@/lib/mock-data";
import { requireAccess } from "@/lib/auth/guard";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Gradebook" };

export default async function GradebookPage({ searchParams }: { searchParams: Promise<{ student?: string }> }) {
  await requireAccess("gradebook");
  const { student: studentId } = await searchParams;
  const focus = students.find((s) => s.id === studentId);

  return (
    <>
      <PageHeader
        title="Gradebook"
        description="Assignments, grades, rubrics and progress."
        actions={
          <Link href="/dashboard/ai-tools?tool=feedback" className={buttonVariants({ variant: "outline", size: "sm" })}>
            <Sparkles className="text-accent-text" /> Draft feedback with AI
          </Link>
        }
      />

      {focus && (
        <Card className="mb-4 border-primary/50">
          <CardContent className="flex flex-col gap-4 pt-5 md:flex-row md:items-center">
            <div className="flex items-center gap-3">
              <Avatar name={focus.name} className="size-12 text-sm" />
              <div>
                <p className="text-lg font-semibold">{focus.name}</p>
                <p className="text-sm text-muted">Grade {focus.gradeLevel} · Guardian: {focus.guardian}</p>
              </div>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-4 md:grid-cols-4">
              {[
                ["Attendance", focus.attendance],
                ["Avg grade", focus.avgGrade],
                ["Completion", focus.completion],
                ["Engagement", focus.engagement],
              ].map(([l, v]) => (
                <div key={l as string}>
                  <p className="text-xs text-muted">{l}</p>
                  <p className="font-semibold">{v}%</p>
                  <Progress value={v as number} tone={(v as number) < 70 ? "danger" : "primary"} className="mt-1" />
                </div>
              ))}
            </div>
            <RiskBadge score={focus.riskScore} />
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Grade distribution</CardTitle>
              <CardDescription>All classes, this term</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <SimpleBar data={gradeDistribution} dataKey="count" xKey="band" name="Students" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Progress over time</CardTitle>
              <CardDescription>School-wide average vs target</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <GradeTrendChart data={gradeTrend} />
          </CardContent>
        </Card>
      </div>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Assignments</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="text-left text-xs text-muted">
              <tr>
                <th className="py-2 font-medium">Assignment</th>
                <th className="py-2 font-medium">Due</th>
                <th className="py-2 font-medium">Submitted</th>
                <th className="py-2 font-medium">Average</th>
                <th className="py-2 font-medium">Rubric</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {assignments.map((a) => (
                <tr key={a.id}>
                  <td className="py-3">
                    <p className="font-medium">{a.title}</p>
                    <p className="text-xs text-muted">{classById(a.classId)?.name} · {a.points} pts</p>
                  </td>
                  <td className="py-3">{formatDate(a.due)}</td>
                  <td className="w-40 py-3">
                    <span className="text-xs text-muted">{a.submitted}/{a.total}</span>
                    <Progress value={(a.submitted / a.total) * 100} className="mt-1" />
                  </td>
                  <td className="py-3">
                    <Badge tone={a.avg >= 85 ? "success" : a.avg >= 75 ? "primary" : "accent"}>{a.avg}%</Badge>
                  </td>
                  <td className="py-3 text-xs text-muted">{a.rubric.join(" · ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Students</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="text-left text-xs text-muted">
              <tr>
                <th className="py-2 font-medium">Student</th>
                <th className="py-2 font-medium">Grade</th>
                <th className="py-2 font-medium">Avg</th>
                <th className="py-2 font-medium">Completion</th>
                <th className="py-2 font-medium">Risk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {students.slice(0, 25).map((s) => (
                <tr key={s.id}>
                  <td className="py-2.5">
                    <Link href={`/dashboard/gradebook?student=${s.id}`} className="flex items-center gap-2 font-medium hover:underline">
                      <Avatar name={s.name} className="size-7 text-[10px]" /> {s.name}
                    </Link>
                  </td>
                  <td className="py-2.5">{s.gradeLevel}</td>
                  <td className="py-2.5">{s.avgGrade}%</td>
                  <td className="py-2.5">{s.completion}%</td>
                  <td className="py-2.5"><RiskBadge score={s.riskScore} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </>
  );
}
