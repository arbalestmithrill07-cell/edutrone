import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui";
import { DemoRolePicker } from "@/components/edutrone/demo-role-picker";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <Card className="w-full max-w-md p-7 animate-fade-up">
      <h1 className="text-2xl font-semibold">Welcome back</h1>
      <p className="mt-1 text-sm text-muted">Choose a demo account to explore EduTrone. Each role sees a different workspace.</p>
      <div className="mt-6">
        <DemoRolePicker />
      </div>
      <p className="mt-6 rounded-xl bg-surface-2 p-3 text-xs text-muted">
        This is a live demo with sample data for a fictional school. Email, magic link and Google sign-in arrive with
        the production release.
      </p>
      <p className="mt-5 text-center text-sm text-muted">
        New to EduTrone?{" "}
        <Link href="/signup" className="font-medium text-primary-text hover:underline">
          Start a free trial
        </Link>
      </p>
    </Card>
  );
}
