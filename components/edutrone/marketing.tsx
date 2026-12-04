import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  Bot,
  CalendarCheck,
  Check,
  ClipboardList,
  GraduationCap,
  LineChart,
  MessageSquareHeart,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  Wand2,
  FileText,
} from "lucide-react";
import { brand } from "@/config/brand";
import { Logo, PoweredByEvotrone } from "./logo";
import { ThemeToggle } from "./theme-provider";
import { buttonVariants, Badge } from "@/components/ui";
import { cn } from "@/lib/utils";

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4" aria-label="Main">
        <Logo />
        <div className="hidden items-center gap-6 text-sm text-muted md:flex">
          <Link href="/features" className="hover:text-foreground">Features</Link>
          <Link href="/#ai" className="hover:text-foreground">AI</Link>
          <Link href="/pricing" className="hover:text-foreground">Pricing</Link>
          <Link href="/#faq" className="hover:text-foreground">FAQ</Link>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/login" className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "hidden sm:inline-flex")}>
            Log in
          </Link>
          <Link href="/signup" className={buttonVariants({ size: "sm" })}>
            Start free trial
          </Link>
        </div>
      </nav>
    </header>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-25 blur-3xl bg-brand-gradient"
      />
      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 text-center md:pt-24">
        <Badge tone="accent" className="mb-5">
          <Sparkles className="size-3.5" /> AI automation for education
        </Badge>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
          <span className="text-brand-gradient">{brand.tagline}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">
          EduTrone runs enrollment, attendance, grading and parent communication on autopilot — and flags students who need
          help before they fall behind.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/signup" className={buttonVariants({ size: "lg" })}>
            Start {brand.trialDays}-day free trial <ArrowRight />
          </Link>
          <Link href="/login" className={buttonVariants({ size: "lg", variant: "outline" })}>
            Try the live demo
          </Link>
        </div>
        <p className="mt-3 text-xs text-muted">No credit card required · FERPA & COPPA-aware</p>
        <DashboardMockup />
      </div>
    </section>
  );
}

/** Lightweight HTML mockup of the dashboard — no image download, crisp at any size. */
function DashboardMockup() {
  const bars = [42, 58, 51, 66, 72, 69, 81, 77, 88, 84, 92, 96];
  return (
    <div className="relative mx-auto mt-14 max-w-5xl rounded-3xl border border-border bg-surface p-2 shadow-2xl shadow-primary/20">
      <div className="flex gap-2 rounded-2xl bg-background p-3 text-left">
        <div className="hidden w-40 shrink-0 flex-col gap-1.5 rounded-xl bg-surface p-3 md:flex" aria-hidden>
          {["Overview", "Enrollment", "Classes", "Attendance", "Gradebook", "Messages", "Automations"].map((l, i) => (
            <div key={l} className={cn("rounded-lg px-2 py-1.5 text-xs", i === 0 ? "bg-primary text-on-primary" : "text-muted")}>
              {l}
            </div>
          ))}
        </div>
        <div className="flex-1 space-y-3">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {[
              ["New enrollments", "36"],
              ["Active students", "1,204"],
              ["Attendance", "94.2%"],
              ["Completion", "87%"],
              ["Avg grade", "82.4%"],
              ["At-risk", "14"],
            ].map(([l, v]) => (
              <div key={l} className="rounded-xl bg-surface p-3">
                <div className="text-[10px] text-muted">{l}</div>
                <div className="font-heading text-lg font-semibold">{v}</div>
              </div>
            ))}
          </div>
          <div className="grid gap-2 md:grid-cols-3">
            <div className="rounded-xl bg-surface p-3 md:col-span-2">
              <div className="mb-2 text-xs text-muted">Enrollments this term</div>
              <div className="flex h-28 items-end gap-1.5" aria-hidden>
                {bars.map((h, i) => (
                  <div
                    key={i}
                    className={cn("flex-1 rounded-t-md", i === bars.length - 1 ? "bg-accent" : "bg-primary")}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-2 rounded-xl bg-surface p-3">
              <div className="text-xs text-muted">At-risk alerts</div>
              {["Zara O. · attendance 71%", "Leo K. · 4 missing", "Mia C. · grade drop"].map((t) => (
                <div key={t} className="flex items-center gap-2 rounded-lg bg-background p-2 text-xs">
                  <span className="size-2 rounded-full bg-danger" /> {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const features = [
  { icon: ClipboardList, title: "Enrollment pipeline", body: "Track every applicant from inquiry to enrolled, with document checklists, guardian consent and tuition setup." },
  { icon: CalendarCheck, title: "One-tap attendance", body: "Mobile roll call in seconds. Heatmaps show patterns across classes, days and terms." },
  { icon: GraduationCap, title: "Gradebook & rubrics", body: "Assignments, rubrics and progress charts that update the moment a grade is entered." },
  { icon: MessageSquareHeart, title: "Family communication", body: "Announcements, guardian messages and newsletters over email, SMS and the portal." },
  { icon: Users, title: "Student & parent portal", body: "Schedules, assignments, grades and tuition payments in one friendly place." },
  { icon: Workflow, title: "Automation builder", body: "Trigger → conditions → actions. Pre-built templates for absences, overdue tuition and more." },
];

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-20">
      <SectionHeading eyebrow="Everything in one place" title="Run your whole school from one dashboard" />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="rounded-2xl border border-border bg-surface p-6">
            <div className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary-text">
              <f.icon className="size-5" />
            </div>
            <h3 className="font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-muted">{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    { n: 1, title: "Set up in minutes", body: "Add your school details, import students from a spreadsheet or start with sample data." },
    { n: 2, title: "Turn on automations", body: "Pick from templates like absence alerts and weekly parent updates — or build your own." },
    { n: 3, title: "Let AI do the busywork", body: "EduTrone drafts feedback, quizzes and parent updates. Teachers review, then send." },
  ];
  return (
    <section className="border-y border-border bg-surface/50">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <SectionHeading eyebrow="How it works" title="From sign-up to running school in an afternoon" />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="relative rounded-2xl border border-border bg-background p-6">
              <span className="mb-4 inline-flex size-10 items-center justify-center rounded-full bg-accent font-heading font-bold text-on-accent">
                {s.n}
              </span>
              <h3 className="font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const aiFeatures = [
  { icon: Bot, title: "Enrollment Chatbot", body: "Answers program questions 24/7, collects applications and books campus tours." },
  { icon: BellRing, title: "At-Risk Alerts", body: "Combines attendance, grades and engagement to flag students early — with the reasons why." },
  { icon: Wand2, title: "Quiz & Lesson Generator", body: "Generate quizzes, worksheets and lesson outlines from any topic and grade level." },
  { icon: FileText, title: "Feedback Assistant", body: "Drafts personalised, rubric-aligned feedback. Teachers always review before it's shared." },
  { icon: LineChart, title: "Parent Update Writer", body: "Weekly progress summaries per student, in plain language families love." },
];

export function AIShowcase() {
  return (
    <section id="ai" className="mx-auto max-w-6xl px-4 py-20">
      <SectionHeading eyebrow="AI that teachers trust" title="Five AI assistants, always with a human in the loop" />
      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {aiFeatures.map((f) => (
          <div key={f.title} className="rounded-2xl border border-border bg-surface p-5">
            <f.icon className="mb-3 size-6 text-accent-text" />
            <h3 className="text-sm font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-muted">{f.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-surface p-5 text-sm">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-success-text" />
        <p className="text-muted">
          <span className="font-medium text-foreground">Student data is never used to train AI models.</span> Every AI draft
          is reviewed by a staff member before it reaches a family, and all actions are recorded in the audit log.
        </p>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-4 py-20">
      <SectionHeading eyebrow="Pricing" title="Simple plans that grow with you" subtitle={`Every plan starts with a ${brand.trialDays}-day free trial.`} />
      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {brand.pricing.map((p) => {
          const highlighted = "highlighted" in p && p.highlighted;
          return (
            <div
              key={p.id}
              className={cn(
                "flex flex-col rounded-3xl border bg-surface p-7",
                highlighted ? "border-primary shadow-xl shadow-primary/20" : "border-border",
              )}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                {highlighted && <Badge tone="accent">Most popular</Badge>}
              </div>
              <p className="mt-1 text-sm text-muted">{p.students}</p>
              <p className="mt-5 font-heading text-4xl font-bold">
                {p.price === null ? "Custom" : `$${p.price}`}
                {p.price !== null && <span className="text-base font-normal text-muted">/mo</span>}
              </p>
              <ul className="mt-6 flex-1 space-y-2.5 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-success-text" /> {f}
                  </li>
                ))}
              </ul>
              <Link
                href={p.price === null ? "mailto:sales@example.com" : "/signup"}
                className={cn(buttonVariants({ variant: highlighted ? "primary" : "outline" }), "mt-8 w-full")}
              >
                {p.price === null ? "Contact sales" : "Start free trial"}
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="border-y border-border bg-surface/50">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <SectionHeading eyebrow="Testimonials" title="What educators say" />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <figure key={i} className="rounded-2xl border border-dashed border-border bg-background p-6">
              <Badge className="mb-3">Placeholder</Badge>
              <blockquote className="text-sm text-muted">
                &ldquo;Testimonial placeholder — a real quote from a pilot school will go here once collected.&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm font-medium">Name, Role · School (placeholder)</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  ["Is EduTrone FERPA and COPPA compliant?", "EduTrone is built FERPA/COPPA-aware: guardian consent is collected for minors, access to student records is restricted by role, and every action is audit-logged. We sign data processing agreements with Institution customers."],
  ["Is student data used to train AI?", "No. Student data is never used to train AI models, and AI outputs are always reviewed by staff before being sent to families."],
  ["Can we use our own domain and logo?", "Yes. Upload your logo for client-facing pages, and Institution plans can run on your own domain (for example portal.yourschool.edu)."],
  ["Can we import our existing student list?", "Yes — import from CSV or Google Classroom, or start with sample data to explore first."],
  ["What happens after the free trial?", "Choose a plan and continue with all your data intact. If you don't, your workspace is paused, never deleted without notice."],
];

export function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-20">
      <SectionHeading eyebrow="FAQ" title="Questions, answered" />
      <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-surface">
        {faqs.map(([q, a]) => (
          <details key={q} className="group p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
              {q}
              <span className="text-muted transition group-open:rotate-45" aria-hidden>+</span>
            </summary>
            <p className="mt-3 text-sm text-muted">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20">
      <div className="relative overflow-hidden rounded-3xl bg-primary p-10 text-center text-on-primary md:p-16">
        <div aria-hidden className="absolute -right-20 -top-20 size-72 rounded-full bg-accent/30 blur-3xl" />
        <h2 className="relative text-3xl font-bold md:text-4xl">Give your teachers their evenings back.</h2>
        <p className="relative mx-auto mt-3 max-w-xl text-white/90">
          Start your {brand.trialDays}-day free trial today. Setup takes less than a minute.
        </p>
        <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/signup" className={buttonVariants({ variant: "accent", size: "lg" })}>
            Start free trial <ArrowRight />
          </Link>
          <Link href="/login" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "border-white/40 hover:bg-white/10")}>
            Explore the demo
          </Link>
        </div>
      </div>
    </section>
  );
}

export function MarketingFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 md:flex-row md:justify-between">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-3 text-sm text-muted">{brand.tagline}</p>
        </div>
        <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
          <div className="space-y-2">
            <p className="font-medium">Product</p>
            <Link href="/features" className="block text-muted hover:text-foreground">Features</Link>
            <Link href="/pricing" className="block text-muted hover:text-foreground">Pricing</Link>
            <Link href="/login" className="block text-muted hover:text-foreground">Live demo</Link>
          </div>
          <div className="space-y-2">
            <p className="font-medium">Company</p>
            <Link href="/#faq" className="block text-muted hover:text-foreground">FAQ</Link>
            <Link href="/#ai" className="block text-muted hover:text-foreground">AI & privacy</Link>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-border px-4 py-6 text-xs text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        <PoweredByEvotrone />
      </div>
    </footer>
  );
}

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-accent-text">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-muted">{subtitle}</p>}
    </div>
  );
}
