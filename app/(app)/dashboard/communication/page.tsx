import { Mail, Megaphone, MessageSquare, Newspaper, Plus, Smartphone } from "lucide-react";
import { Avatar, Badge, Card, CardContent, CardDescription, CardHeader, CardTitle, PageHeader, buttonVariants } from "@/components/ui";
import { announcements, messages } from "@/lib/mock-data";
import { requireAccess } from "@/lib/auth/guard";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Communication" };

export default async function CommunicationPage() {
  const session = await requireAccess("communication");
  const isGuardian = session.role === "guardian";
  return (
    <>
      <PageHeader
        title="Communication"
        description={isGuardian ? "Messages with your child's teachers and school announcements." : "Announcements, guardian messages and newsletters."}
        actions={
          !isGuardian && (
            <button className={buttonVariants({ size: "sm" })}>
              <Plus /> New announcement
            </button>
          )
        }
      />
      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <div>
              <CardTitle className="flex items-center gap-2"><Megaphone className="size-4 text-accent-text" /> Announcements</CardTitle>
              <CardDescription>Sent by email, SMS and the portal</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {announcements.map((a) => (
              <article key={a.id} className="rounded-xl border border-border bg-background p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold">{a.title}</h3>
                  <Badge tone="primary">{a.audience}</Badge>
                  <span className="ml-auto text-xs text-muted">{formatDate(a.date)}</span>
                </div>
                <p className="mt-1.5 text-sm text-muted">{a.body}</p>
                <div className="mt-3 flex items-center gap-3 text-xs text-muted">
                  <span>{a.author}</span>
                  {a.channel.includes("Email") && <span className="flex items-center gap-1"><Mail className="size-3.5" /> Email</span>}
                  {a.channel.includes("SMS") && <span className="flex items-center gap-1"><Smartphone className="size-3.5" /> SMS</span>}
                  {a.channel.includes("Portal") && <span className="flex items-center gap-1"><MessageSquare className="size-3.5" /> Portal</span>}
                </div>
              </article>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Guardian messages</CardTitle>
              <Badge tone="accent">{messages.filter((m) => m.unread).length} unread</Badge>
            </CardHeader>
            <CardContent>
              <ul className="divide-y divide-border">
                {(isGuardian ? messages.slice(0, 2) : messages).map((m) => (
                  <li key={m.id} className="flex gap-3 py-3">
                    <Avatar name={m.from} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-medium">{m.from}</p>
                        {m.unread && <span className="size-2 rounded-full bg-accent" aria-label="Unread" />}
                        <span className="ml-auto shrink-0 text-xs text-muted">{m.time}</span>
                      </div>
                      <p className="text-xs text-muted">Re: {m.student}</p>
                      <p className="mt-0.5 truncate text-sm text-muted">{m.preview}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          {!isGuardian && (
            <Card>
              <CardHeader>
                <div>
                  <CardTitle className="flex items-center gap-2"><Newspaper className="size-4 text-primary-text" /> Newsletter</CardTitle>
                  <CardDescription>December edition · draft</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p>Sections: Principal&apos;s note · Winter concert · Science fair · Student spotlight</p>
                <p className="text-muted">Scheduled to 214 families · Fri Dec 11, 3:00 PM</p>
                <div className="flex gap-2 pt-2">
                  <button className={buttonVariants({ size: "sm", variant: "outline" })}>Preview</button>
                  <button className={buttonVariants({ size: "sm" })}>Review & schedule</button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
