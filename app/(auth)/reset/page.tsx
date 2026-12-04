import type { Metadata } from "next";
import Link from "next/link";
import { Button, Card, Input, Label } from "@/components/ui";

export const metadata: Metadata = { title: "Reset password" };

export default function ResetPage() {
  return (
    <Card className="w-full max-w-md p-7">
      <h1 className="text-2xl font-semibold">Reset your password</h1>
      <p className="mt-1 text-sm text-muted">We&apos;ll email you a secure link to set a new password.</p>
      <form className="mt-6 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@school.edu" autoComplete="email" />
        </div>
        <Button type="button" className="w-full" disabled title="Available in the production release">
          Send reset link
        </Button>
        <p className="text-xs text-muted">Password reset is enabled once real accounts launch.</p>
      </form>
      <p className="mt-5 text-center text-sm">
        <Link href="/login" className="text-primary-text hover:underline">Back to log in</Link>
      </p>
    </Card>
  );
}
