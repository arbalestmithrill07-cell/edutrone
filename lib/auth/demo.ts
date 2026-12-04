import type { Role } from "@/lib/mock-data";

/**
 * Phase 1 demo authentication.
 * A signed-in demo user is represented by a cookie holding the chosen role.
 * Phase 2 replaces this with Supabase Auth (email, magic link, Google);
 * the rest of the app only depends on `getSession()`.
 */
export const DEMO_COOKIE = "edutrone_demo";

export const demoUsers: Record<Role, { name: string; email: string; title: string; description: string }> = {
  admin: { name: "Jordan Rivera", email: "admin@demo.edutrone", title: "Admin", description: "Full access: enrollment, billing, settings" },
  teacher: { name: "Elena Brooks", email: "teacher@demo.edutrone", title: "Teacher", description: "Classes, attendance, gradebook, AI tools" },
  counselor: { name: "Anita Patel", email: "counselor@demo.edutrone", title: "Counselor", description: "At-risk alerts, student support" },
  student: { name: "Ava Santos", email: "student@demo.edutrone", title: "Student", description: "Schedule, assignments, grades" },
  guardian: { name: "Maria Santos", email: "guardian@demo.edutrone", title: "Guardian", description: "Child's progress, messages, payments" },
};

export const roles = Object.keys(demoUsers) as Role[];

export function isRole(v: unknown): v is Role {
  return typeof v === "string" && (roles as string[]).includes(v);
}

/** Which dashboard areas each role can open. */
export const roleAccess: Record<Role, string[]> = {
  admin: ["overview", "enrollment", "classes", "attendance", "gradebook", "communication", "portal", "ai-tools", "automations", "settings"],
  teacher: ["overview", "classes", "attendance", "gradebook", "communication", "ai-tools"],
  counselor: ["overview", "enrollment", "attendance", "gradebook", "communication", "ai-tools"],
  student: ["portal"],
  guardian: ["portal", "communication"],
};

export function homeFor(role: Role) {
  return role === "student" || role === "guardian" ? "/dashboard/portal" : "/dashboard";
}
