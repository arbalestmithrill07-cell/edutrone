import { Bell, Building2, CreditCard, Globe, KeyRound, Palette, Plug, Upload, Users } from "lucide-react";
import { Avatar, Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Label, PageHeader } from "@/components/ui";
import { LogoMark } from "@/components/edutrone/logo";
import { requireAccess } from "@/lib/auth/guard";
import { demoUsers, roles } from "@/lib/auth/demo";
import { getSiteUrl } from "@/lib/site";

export const metadata = { title: "Settings" };

const integrations = [
  { name: "Google Classroom", desc: "Sync rosters and assignments", status: "Stub" },
  { name: "Zoom", desc: "Create class meetings automatically", status: "Stub" },
  { name: "Stripe", desc: "Tuition payments & subscriptions", status: "Not connected" },
  { name: "Resend", desc: "Transactional & newsletter email", status: "Not connected" },
  { name: "Twilio", desc: "SMS alerts to guardians", status: "Not connected" },
];

export default async function SettingsPage() {
  await requireAccess("settings");
  const siteUrl = getSiteUrl();
  return (
    <>
      <PageHeader title="Settings" description="Workspace profile, team, billing, branding and integrations." />
      <div className="grid gap-4 xl:grid-cols-2">
        <Section icon={Building2} title="Profile" desc="Your organization's details">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field id="org" label="Organization name" defaultValue="Northside Academy" />
            <Field id="tz" label="Time zone" defaultValue="America/New_York" />
            <Field id="email" label="Contact email" defaultValue="office@northside.demo" />
            <Field id="phone" label="Phone" defaultValue="+1 (555) 010-2040" />
          </div>
        </Section>

        <Section icon={Users} title="Team & roles" desc="Invite staff and control what each role can see">
          <ul className="divide-y divide-border">
            {roles.map((r) => (
              <li key={r} className="flex items-center gap-3 py-2.5">
                <Avatar name={demoUsers[r].name} />
                <div className="flex-1">
                  <p className="text-sm font-medium">{demoUsers[r].name}</p>
                  <p className="text-xs text-muted">{demoUsers[r].email}</p>
                </div>
                <Badge tone={r === "admin" ? "primary" : "default"}>{demoUsers[r].title}</Badge>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex gap-2">
            <Input placeholder="colleague@school.edu" aria-label="Invite email" />
            <Button variant="outline">Invite</Button>
          </div>
        </Section>

        <Section icon={CreditCard} title="Billing" desc="Plan, invoices and payment method via Stripe">
          <div className="flex items-center justify-between rounded-xl bg-background p-4">
            <div>
              <p className="font-semibold">Pro · trial</p>
              <p className="text-sm text-muted">11 days left · then $249/mo · 120 / 1,000 students</p>
            </div>
            <Button disabled title="Stripe customer portal is enabled in the production release">Manage billing</Button>
          </div>
        </Section>

        <Section icon={Palette} title="Branding" desc="Logo and colors for client-facing pages (portal, emails, chatbot)">
          <div className="flex items-center gap-4">
            <div className="flex size-16 items-center justify-center rounded-2xl border border-dashed border-border">
              <LogoMark size={40} />
            </div>
            <div className="space-y-2">
              <Button variant="outline" size="sm"><Upload /> Upload logo</Button>
              <p className="text-xs text-muted">PNG or SVG, at least 256×256.</p>
            </div>
          </div>
        </Section>

        <Section icon={Globe} title="Domain" desc="Where families and staff reach your workspace">
          <div className="space-y-3">
            <div>
              <p className="text-xs text-muted">Current address</p>
              <p className="font-mono text-sm">{siteUrl}</p>
            </div>
            <div className="flex gap-2">
              <Input placeholder="portal.yourschool.edu" aria-label="Custom domain" />
              <Button variant="outline" disabled title="Custom domains are available on the Institution plan">Connect</Button>
            </div>
            <p className="text-xs text-muted">Custom domains are available on the Institution plan.</p>
          </div>
        </Section>

        <Section icon={Plug} title="Integrations" desc="Connected services">
          <ul className="divide-y divide-border">
            {integrations.map((i) => (
              <li key={i.name} className="flex items-center gap-3 py-2.5">
                <div className="flex-1">
                  <p className="text-sm font-medium">{i.name}</p>
                  <p className="text-xs text-muted">{i.desc}</p>
                </div>
                <Badge tone={i.status === "Stub" ? "accent" : "default"}>{i.status}</Badge>
                <Button variant="outline" size="sm">Configure</Button>
              </li>
            ))}
          </ul>
        </Section>

        <Section icon={Bell} title="Notifications" desc="How you hear about important events">
          {["At-risk alerts", "New applications", "Overdue tuition", "Automation failures"].map((n) => (
            <label key={n} className="flex items-center justify-between py-2 text-sm">
              {n}
              <span className="flex gap-4 text-xs text-muted">
                <span className="flex items-center gap-1.5"><input type="checkbox" defaultChecked className="accent-[var(--brand-primary)]" /> In-app</span>
                <span className="flex items-center gap-1.5"><input type="checkbox" defaultChecked className="accent-[var(--brand-primary)]" /> Email</span>
                <span className="flex items-center gap-1.5"><input type="checkbox" className="accent-[var(--brand-primary)]" /> SMS</span>
              </span>
            </label>
          ))}
        </Section>

        <Section icon={KeyRound} title="API keys" desc="For custom integrations with the EduTrone API">
          <div className="flex items-center justify-between rounded-xl bg-background p-3 font-mono text-sm">
            <span>edt_demo_••••••••••••3f9a</span>
            <Badge>Demo</Badge>
          </div>
          <Button variant="outline" size="sm" className="mt-3">Create key</Button>
        </Section>
      </div>
    </>
  );
}

function Section({ icon: Icon, title, desc, children }: { icon: typeof Bell; title: string; desc: string; children: React.ReactNode }) {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle className="flex items-center gap-2">
            <Icon className="size-4 text-primary-text" /> {title}
          </CardTitle>
          <CardDescription>{desc}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function Field({ id, label, defaultValue }: { id: string; label: string; defaultValue: string }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} defaultValue={defaultValue} />
    </div>
  );
}
