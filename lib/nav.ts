import {
  CalendarCheck,
  ClipboardList,
  GraduationCap,
  LayoutDashboard,
  MessagesSquare,
  Settings,
  Sparkles,
  Users,
  Workflow,
  CalendarDays,
  type LucideIcon,
} from "lucide-react";

export type NavItem = { key: string; label: string; href: string; icon: LucideIcon; description: string };

export const navItems: NavItem[] = [
  { key: "overview", label: "Overview", href: "/dashboard", icon: LayoutDashboard, description: "KPIs, funnel, revenue and at-risk students" },
  { key: "enrollment", label: "Enrollment", href: "/dashboard/enrollment", icon: ClipboardList, description: "Application pipeline and documents" },
  { key: "classes", label: "Classes & Schedule", href: "/dashboard/classes", icon: CalendarDays, description: "Timetable, rooms and teachers" },
  { key: "attendance", label: "Attendance", href: "/dashboard/attendance", icon: CalendarCheck, description: "Roll call and attendance heatmap" },
  { key: "gradebook", label: "Gradebook", href: "/dashboard/gradebook", icon: GraduationCap, description: "Assignments, grades and rubrics" },
  { key: "communication", label: "Communication", href: "/dashboard/communication", icon: MessagesSquare, description: "Announcements and guardian messages" },
  { key: "portal", label: "Student & Parent Portal", href: "/dashboard/portal", icon: Users, description: "Schedule, assignments, grades, payments" },
  { key: "ai-tools", label: "AI Tools", href: "/dashboard/ai-tools", icon: Sparkles, description: "Quiz generator, feedback, parent updates, chatbot" },
  { key: "automations", label: "Automations", href: "/dashboard/automations", icon: Workflow, description: "Triggers, conditions, actions and run history" },
  { key: "settings", label: "Settings", href: "/dashboard/settings", icon: Settings, description: "Team, billing, branding, integrations, API keys" },
];

export function navForPath(pathname: string) {
  return (
    [...navItems].sort((a, b) => b.href.length - a.href.length).find((n) => pathname === n.href || pathname.startsWith(n.href + "/")) ??
    navItems[0]
  );
}
