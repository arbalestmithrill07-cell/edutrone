import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button, Card, Input, Label, Select } from "@/components/ui";
import { signInAsRole } from "@/lib/auth/actions";
import { brand } from "@/config/brand";

export const metadata: Metadata = { title: "Start your free trial" };

export default function SignupPage() {
  return (
    <div className="grid w-full max-w-4xl gap-6 md:grid-cols-2">
      <div className="hidden flex-col justify-center md:flex">
        <h1 className="text-3xl font-bold">Start your {brand.trialDays}-day free trial</h1>
        <p className="mt-3 text-muted">Set up your school in under a minute. No credit card required.</p>
        <ul className="mt-6 space-y-3 text-sm">
          {["Pre-loaded sample school to explore", "Automation templates ready to switch on", "AI assistants with teacher review", "Cancel anytime"].map((t) => (
            <li key={t} className="flex gap-2">
              <Check className="size-4 text-success-text" /> {t}
            </li>
          ))}
        </ul>
      </div>
      <Card className="p-7 animate-fade-up">
        <h2 className="text-xl font-semibold md:hidden">Start your free trial</h2>
        <form action={signInAsRole} className="space-y-4">
          <input type="hidden" name="role" value="admin" />
          <div className="space-y-1.5">
            <Label htmlFor="school">School or organization name</Label>
            <Input id="school" name="school" placeholder="Northside Academy" autoComplete="organization" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="name">Your name</Label>
            <Input id="name" name="name" placeholder="Jordan Rivera" autoComplete="name" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="type">Type</Label>
            <Select id="type" name="type" defaultValue="school">
              <option value="school">K-12 school</option>
              <option value="tutoring">Tutoring center</option>
              <option value="academy">Training academy</option>
              <option value="creator">Online course creator</option>
            </Select>
          </div>
          <Button type="submit" className="w-full" size="lg">
            Create demo workspace
          </Button>
          <p className="text-xs text-muted">
            Preview build: this opens a sample workspace as an Admin. Your details are not stored yet.
          </p>
        </form>
        <p className="mt-5 text-center text-sm text-muted">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-primary-text hover:underline">
            Log in
          </Link>
        </p>
      </Card>
    </div>
  );
}
