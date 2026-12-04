"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, Filter, Play, Plus, RefreshCw, Trash2, XCircle, Zap } from "lucide-react";
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Select } from "@/components/ui";
import type { Automation } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const TRIGGERS = ["Student marked absent", "Application submitted", "Risk score rises above 60", "Assignment past due", "Invoice 3 days overdue", "Every Friday 3:00 PM", "Grade entered below 60%"];
const CONDITIONS = ["Absence is unexcused", "Student is active", "Guardian opted in", "Balance > $0", "No submission", "Grade level ≤ 8"];
const ACTIONS = ["Send email to guardian", "Send SMS to guardian", "Create task for counselor", "Update record: flag student", "Call webhook", "Run AI step: draft guardian note", "Notify homeroom teacher"];

type Run = { id: string; automation: string; status: string; time: string; detail: string };

export function AutomationBuilder({ initial, runs }: { initial: Automation[]; runs: Run[] }) {
  const [list, setList] = useState(initial);
  const [editing, setEditing] = useState<Automation | null>(null);

  function save(a: Automation) {
    setList((l) => (l.some((x) => x.id === a.id) ? l.map((x) => (x.id === a.id ? a : x)) : [a, ...l]));
    setEditing(null);
  }

  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <div className="space-y-4 xl:col-span-2">
        {editing ? (
          <Builder automation={editing} onCancel={() => setEditing(null)} onSave={save} />
        ) : (
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Your automations</CardTitle>
                <CardDescription>{list.filter((a) => a.enabled).length} active</CardDescription>
              </div>
              <Button
                size="sm"
                onClick={() =>
                  setEditing({ id: `au${Date.now()}`, name: "Untitled automation", trigger: TRIGGERS[0], conditions: [], actions: [ACTIONS[0]], enabled: true, runs: 0, lastRun: "Never" })
                }
              >
                <Plus /> New automation
              </Button>
            </CardHeader>
            <CardContent>
              <ul className="divide-y divide-border">
                {list.map((a) => (
                  <li key={a.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{a.name}</p>
                        {a.template && <Badge>Template</Badge>}
                      </div>
                      <p className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-muted">
                        <Zap className="size-3.5 text-accent-text" /> {a.trigger}
                        <span aria-hidden>→</span> {a.actions.join(", ")}
                      </p>
                      <p className="mt-1 text-xs text-muted">{a.runs} runs · last {a.lastRun}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" onClick={() => setEditing(a)}>Edit</Button>
                      <Toggle checked={a.enabled} label={`Enable ${a.name}`} onChange={(v) => setList((l) => l.map((x) => (x.id === a.id ? { ...x, enabled: v } : x)))} />
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>Run history</CardTitle>
            <CardDescription>Failures retry automatically 3× with backoff</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {runs.map((r) => (
              <li key={r.id} className="flex gap-3 rounded-xl bg-background p-3">
                {r.status === "success" ? (
                  <CheckCircle2 className="size-4 shrink-0 text-success-text" aria-label="Success" />
                ) : r.status === "failed" ? (
                  <XCircle className="size-4 shrink-0 text-danger-text" aria-label="Failed" />
                ) : (
                  <RefreshCw className="size-4 shrink-0 text-accent-text" aria-label="Retrying" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{r.automation}</p>
                  <p className="text-xs text-muted">{r.detail}</p>
                  <p className="mt-0.5 text-xs text-muted">{r.time}</p>
                </div>
                {r.status === "failed" && (
                  <Button variant="ghost" size="sm">Retry</Button>
                )}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

function Builder({ automation, onCancel, onSave }: { automation: Automation; onCancel: () => void; onSave: (a: Automation) => void }) {
  const [a, setA] = useState(automation);
  const [tested, setTested] = useState(false);
  return (
    <Card>
      <CardHeader>
        <Input value={a.name} onChange={(e) => setA({ ...a, name: e.target.value })} className="max-w-sm text-base font-semibold" aria-label="Automation name" />
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={onCancel}>Cancel</Button>
          <Button size="sm" onClick={() => onSave(a)}>Save</Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-1">
        <Step icon={Zap} title="When this happens" tone="accent">
          <Select value={a.trigger} onChange={(e) => setA({ ...a, trigger: e.target.value })} aria-label="Trigger">
            {TRIGGERS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Select>
        </Step>
        <Connector />
        <Step icon={Filter} title="Only if (optional)" tone="primary">
          <ItemList items={a.conditions} options={CONDITIONS} onChange={(conditions) => setA({ ...a, conditions })} addLabel="Add condition" />
        </Step>
        <Connector />
        <Step icon={Play} title="Then do this" tone="success">
          <ItemList items={a.actions} options={ACTIONS} onChange={(actions) => setA({ ...a, actions })} addLabel="Add action" />
          {a.actions.some((x) => x.startsWith("Run AI")) && (
            <p className="mt-2 text-xs text-muted">AI steps create drafts that wait for staff approval before anything is sent to families.</p>
          )}
        </Step>
        <div className="flex items-center gap-3 pt-4">
          <Button variant="outline" size="sm" onClick={() => setTested(true)}>
            <Play /> Test run
          </Button>
          {tested && <span className="text-sm text-success-text">✓ Test run succeeded with sample data (no messages sent)</span>}
        </div>
      </CardContent>
    </Card>
  );
}

function Step({ icon: Icon, title, tone, children }: { icon: typeof Zap; title: string; tone: "accent" | "primary" | "success"; children: React.ReactNode }) {
  const toneCls = { accent: "bg-accent/15 text-accent-text", primary: "bg-primary/15 text-primary-text", success: "bg-success/15 text-success-text" }[tone];
  return (
    <div className="rounded-2xl border border-border bg-background p-4">
      <p className="mb-3 flex items-center gap-2 text-sm font-semibold">
        <span className={cn("inline-flex size-7 items-center justify-center rounded-lg", toneCls)}>
          <Icon className="size-4" />
        </span>
        {title}
      </p>
      {children}
    </div>
  );
}

function Connector() {
  return (
    <div className="flex justify-center py-1" aria-hidden>
      <ChevronDown className="size-4 text-muted" />
    </div>
  );
}

function ItemList({ items, options, onChange, addLabel }: { items: string[]; options: string[]; onChange: (v: string[]) => void; addLabel: string }) {
  return (
    <div className="space-y-2">
      {items.map((it, i) => (
        <div key={i} className="flex gap-2">
          <Select value={it} onChange={(e) => onChange(items.map((x, j) => (j === i ? e.target.value : x)))} aria-label={`${addLabel} ${i + 1}`}>
            {[it, ...options.filter((o) => o !== it)].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </Select>
          <Button variant="ghost" size="icon" onClick={() => onChange(items.filter((_, j) => j !== i))} aria-label="Remove">
            <Trash2 />
          </Button>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={() => onChange([...items, options[0]])}>
        <Plus /> {addLabel}
      </Button>
    </div>
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn("relative h-6 w-11 rounded-full transition-colors", checked ? "bg-success" : "bg-surface-2 border border-border")}
    >
      <span className={cn("absolute top-0.5 size-5 rounded-full bg-white shadow transition-all", checked ? "left-5" : "left-0.5")} />
    </button>
  );
}
