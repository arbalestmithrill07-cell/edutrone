import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { AppShell } from "@/components/edutrone/app-shell";

export const metadata = { title: { default: "Dashboard", template: "%s · EduTrone" }, robots: { index: false } };

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/login");
  return <AppShell user={{ name: session.name, email: session.email, role: session.role, title: session.title }}>{children}</AppShell>;
}
