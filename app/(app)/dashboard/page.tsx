import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Download } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, PageHeader, buttonVariants } from "@/components/ui";
import { FunnelChart, RevenueChart, TrendArea } from "@/components/edutrone/charts";
import { Achievement, AtRiskList, KpiCard } from "@/components/edutrone/widgets";
import { atRiskStudents, enrollmentTrend, funnel, kpis, revenueByMonth } from "@/lib/mock-data";
import { getSession } from "@/lib/auth/session";
import { homeFor } from "@/lib/auth/demo";
import { formatCurrency } from "@/lib/utils";

export default async function OverviewPage() {
  const session = await getSession();
  if (session && (session.role === "student" || session.role === "guardian")) redirect(homeFor(session.role));
  const isAdmin = session?.role === "admin";
  const collected = revenueByMonth.reduce((a, m) => a + m.collected, 0);

  return (
    <>
      <PageHeader
        title={`Good morning, ${session?.name.split(" ")[0] ?? "there"}`}
        description="Here's what's happening at Northside Academy today."
        actions={
          <>
            <Achievement>Attendance up 3 weeks in a row</Achievement>
            <button className={buttonVariants({ variant: "outline", size: "sm" })}>
              <Download /> Export
            </button>
          </>
        }
      />

      <section aria-label="Key metrics" className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {kpis().map((k) => (
          <KpiCard key={k.key} k={k} />
        ))}
      </section>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-1">
          <CardHeader>
            <div>
              <CardTitle>Enrollment funnel</CardTitle>
              <CardDescription>This admissions cycle</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <FunnelChart data={funnel} />
          </CardContent>
        </Card>
        <Card className="xl:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>Tuition revenue</CardTitle>
              <CardDescription>{isAdmin ? `${formatCurrency(collected)} collected in the last 6 months` : "Billed vs collected"}</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <RevenueChart data={revenueByMonth} />
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>Weekly new enrollments</CardTitle>
              <CardDescription>Last 12 weeks</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <TrendArea data={enrollmentTrend} dataKey="enrollments" xKey="week" name="Enrollments" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div>
              <CardTitle>At-risk students</CardTitle>
              <CardDescription>AI-flagged from attendance, grades & engagement</CardDescription>
            </div>
            <Link href="/dashboard/attendance" className="text-xs text-primary-text hover:underline">
              View all
            </Link>
          </CardHeader>
          <CardContent>
            <AtRiskList students={atRiskStudents} limit={5} />
            <Link href="/dashboard/automations" className={buttonVariants({ variant: "outline", size: "sm", className: "mt-3 w-full" })}>
              Set up intervention automation <ArrowRight />
            </Link>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
