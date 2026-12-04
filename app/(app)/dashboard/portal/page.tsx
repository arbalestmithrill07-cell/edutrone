import { CalendarDays, CreditCard, GraduationCap, ListTodo } from "lucide-react";
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, PageHeader, Progress } from "@/components/ui";
import { Achievement } from "@/components/edutrone/widgets";
import { assignments, classById, invoices, teacherById, timetable } from "@/lib/mock-data";
import { requireAccess } from "@/lib/auth/guard";
import { formatCurrency, formatDate } from "@/lib/utils";

export const metadata = { title: "Portal" };

export default async function PortalPage() {
  const session = await requireAccess("portal");
  const isGuardian = session.role === "guardian";
  const isStaff = session.role === "admin";
  const today = timetable.filter((t) => t.day === 3).sort((a, b) => a.start.localeCompare(b.start));
  const upcoming = assignments.slice(0, 6);
  const grades = [
    { cls: "Algebra I", grade: 91, trend: "+3" },
    { cls: "Biology", grade: 86, trend: "+1" },
    { cls: "English Literature", grade: 94, trend: "+5" },
    { cls: "World History", grade: 82, trend: "-2" },
    { cls: "Intro to Python", grade: 97, trend: "+4" },
  ];
  const myInvoices = invoices.slice(0, 4);

  return (
    <>
      <PageHeader
        title={isGuardian ? "Ava's progress" : isStaff ? "Portal preview" : `Hi ${session.name.split(" ")[0]}!`}
        description={
          isStaff
            ? "This is what students and guardians see. Previewing as Ava Santos, Grade 8."
            : isGuardian
              ? "Schedule, assignments, grades and payments for Ava Santos (Grade 8)."
              : "Here's your day, your work and your grades."
        }
        actions={<Achievement>3-week perfect attendance streak!</Achievement>}
      />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><CalendarDays className="size-4 text-primary-text" /> Today&apos;s schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-2">
              {today.map((c) => (
                <li key={c.id} className="flex gap-3 rounded-xl bg-background p-3">
                  <span className="w-12 text-xs text-muted">{c.start}</span>
                  <div>
                    <p className="text-sm font-medium">{c.name}</p>
                    <p className="text-xs text-muted">{c.room} · {teacherById(c.teacherId)?.name}</p>
                  </div>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ListTodo className="size-4 text-primary-text" /> Assignments</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {upcoming.map((a, i) => {
                const done = i % 3 === 1;
                return (
                  <li key={a.id} className="flex items-center gap-3 rounded-xl bg-background p-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{a.title}</p>
                      <p className="text-xs text-muted">{classById(a.classId)?.name} · due {formatDate(a.due)}</p>
                    </div>
                    <Badge tone={done ? "success" : i === 0 ? "danger" : "default"}>{done ? "Submitted" : i === 0 ? "Due soon" : "To do"}</Badge>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle className="flex items-center gap-2"><GraduationCap className="size-4 text-primary-text" /> Grades</CardTitle>
              <CardDescription>Term 1 average 90%</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {grades.map((g) => (
              <div key={g.cls}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{g.cls}</span>
                  <span className="font-medium">
                    {g.grade}% <span className={g.trend.startsWith("+") ? "text-success-text" : "text-danger-text"}>{g.trend}</span>
                  </span>
                </div>
                <Progress value={g.grade} tone={g.grade >= 90 ? "success" : "primary"} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {(isGuardian || isStaff) && (
        <Card className="mt-4">
          <CardHeader>
            <div>
              <CardTitle className="flex items-center gap-2"><CreditCard className="size-4 text-primary-text" /> Tuition & payments</CardTitle>
              <CardDescription>Payments are processed securely by Stripe</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm">
              <thead className="text-left text-xs text-muted">
                <tr>
                  <th className="py-2 font-medium">Invoice</th>
                  <th className="py-2 font-medium">Due</th>
                  <th className="py-2 font-medium">Amount</th>
                  <th className="py-2 font-medium">Status</th>
                  <th />
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {myInvoices.map((inv) => (
                  <tr key={inv.id}>
                    <td className="py-2.5 font-medium">{inv.id}</td>
                    <td className="py-2.5">{formatDate(inv.due)}</td>
                    <td className="py-2.5">{formatCurrency(inv.amount)}</td>
                    <td className="py-2.5">
                      <Badge tone={inv.status === "Paid" ? "success" : inv.status === "Overdue" ? "danger" : "accent"}>{inv.status}</Badge>
                    </td>
                    <td className="py-2.5 text-right">
                      {inv.status !== "Paid" && (
                        <Button size="sm" disabled title="Stripe checkout is enabled in the production release">
                          Pay now
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </>
  );
}
