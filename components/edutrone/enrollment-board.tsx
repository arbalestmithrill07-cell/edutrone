"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, ChevronLeft, ChevronRight, Circle, Plus, X } from "lucide-react";
import { Badge, Button, Card, Input, Label, Select } from "@/components/ui";
import { appStages, programs, type Application, type AppStage } from "@/lib/mock-data";
import { cn, formatCurrency, formatDate } from "@/lib/utils";

export function EnrollmentBoard({ initial, canEdit }: { initial: Application[]; canEdit: boolean }) {
  const [apps, setApps] = useState(initial);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");
  const selected = apps.find((a) => a.id === selectedId) ?? null;

  const visible = useMemo(() => (filter === "all" ? apps : apps.filter((a) => a.program === filter)), [apps, filter]);

  function move(id: string, dir: -1 | 1) {
    setApps((list) =>
      list.map((a) => {
        if (a.id !== id) return a;
        const i = Math.max(0, Math.min(appStages.length - 1, appStages.indexOf(a.stage) + dir));
        return { ...a, stage: appStages[i] };
      }),
    );
  }
  function toggleDoc(id: string, label: string) {
    setApps((list) => list.map((a) => (a.id === id ? { ...a, docs: a.docs.map((d) => (d.label === label ? { ...d, done: !d.done } : d)) } : a)));
  }
  function updateTuition(id: string, tuition: number) {
    setApps((list) => list.map((a) => (a.id === id ? { ...a, tuition } : a)));
  }

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Select value={filter} onChange={(e) => setFilter(e.target.value)} className="w-auto" aria-label="Filter by program">
          <option value="all">All programs</option>
          {programs.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </Select>
        <p className="text-sm text-muted">{visible.length} applicants</p>
        {canEdit && (
          <Button
            size="sm"
            className="ml-auto"
            onClick={() => {
              const id = `a${Date.now()}`;
              setApps((l) => [
                {
                  id,
                  name: "New applicant",
                  program: programs[0],
                  stage: "Inquiry",
                  submitted: new Date().toISOString(),
                  source: "Manual",
                  tuition: 4800,
                  docs: initial[0].docs.map((d) => ({ ...d, done: false })),
                },
                ...l,
              ]);
              setSelectedId(id);
            }}
          >
            <Plus /> Add applicant
          </Button>
        )}
      </div>

      <div className="flex gap-3 overflow-x-auto pb-4">
        {appStages.map((stage) => {
          const items = visible.filter((a) => a.stage === stage);
          return (
            <section key={stage} className="w-72 shrink-0 rounded-2xl border border-border bg-surface/60 p-3" aria-label={stage}>
              <div className="mb-3 flex items-center justify-between px-1">
                <h2 className="text-sm font-semibold">{stage}</h2>
                <Badge tone={stage === "Enrolled" ? "success" : stage === "Accepted" ? "accent" : "default"}>{items.length}</Badge>
              </div>
              <div className="space-y-2">
                {items.map((a) => (
                  <AppCard key={a.id} app={a} onOpen={() => setSelectedId(a.id)} onMove={canEdit ? (d) => move(a.id, d) : undefined} />
                ))}
                {items.length === 0 && <p className="px-1 py-6 text-center text-xs text-muted">No applicants</p>}
              </div>
            </section>
          );
        })}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={`Application: ${selected.name}`}>
          <div className="absolute inset-0 bg-black/50" onClick={() => setSelectedId(null)} />
          <Card className="relative h-full w-full max-w-md overflow-y-auto rounded-none border-y-0 border-r-0 p-6">
            <button onClick={() => setSelectedId(null)} className="absolute right-4 top-4 p-1 text-muted" aria-label="Close">
              <X className="size-5" />
            </button>
            <p className="text-xs text-muted">Application</p>
            <h2 className="text-xl font-semibold">{selected.name}</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              <Badge tone="primary">{selected.stage}</Badge>
              <Badge>{selected.program}</Badge>
              <Badge>via {selected.source}</Badge>
            </div>

            <h3 className="mt-6 text-sm font-semibold">Document checklist</h3>
            <ul className="mt-2 space-y-1.5">
              {selected.docs.map((d) => (
                <li key={d.label}>
                  <button
                    disabled={!canEdit}
                    onClick={() => toggleDoc(selected.id, d.label)}
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm hover:bg-surface-2 disabled:hover:bg-transparent"
                  >
                    {d.done ? <CheckCircle2 className="size-4 text-success-text" /> : <Circle className="size-4 text-muted" />}
                    <span className={cn(d.done && "text-muted line-through")}>{d.label}</span>
                  </button>
                </li>
              ))}
            </ul>

            <h3 className="mt-6 text-sm font-semibold">Acceptance & tuition setup</h3>
            <div className="mt-2 space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="tuition">Annual tuition (USD)</Label>
                <Input
                  id="tuition"
                  type="number"
                  value={selected.tuition}
                  disabled={!canEdit}
                  onChange={(e) => updateTuition(selected.id, Number(e.target.value))}
                />
              </div>
              <p className="text-sm text-muted">
                10 monthly installments of <span className="font-medium text-foreground">{formatCurrency(selected.tuition / 10)}</span> via Stripe.
              </p>
              {canEdit && (
                <div className="flex gap-2">
                  <Button
                    className="flex-1"
                    onClick={() => setApps((l) => l.map((a) => (a.id === selected.id ? { ...a, stage: "Accepted" } : a)))}
                    disabled={selected.docs.some((d) => !d.done)}
                    title={selected.docs.some((d) => !d.done) ? "Complete all documents first" : undefined}
                  >
                    Accept & send offer
                  </Button>
                </div>
              )}
              {selected.docs.some((d) => !d.done) && <p className="text-xs text-muted">All documents (incl. guardian consent) are required before acceptance.</p>}
            </div>
          </Card>
        </div>
      )}
    </>
  );
}

function AppCard({ app, onOpen, onMove }: { app: Application; onOpen: () => void; onMove?: (d: -1 | 1) => void }) {
  const done = app.docs.filter((d) => d.done).length;
  const idx = appStages.indexOf(app.stage as AppStage);
  return (
    <div className="rounded-xl border border-border bg-background p-3">
      <button onClick={onOpen} className="w-full text-left">
        <p className="text-sm font-medium">{app.name}</p>
        <p className="text-xs text-muted">{app.program}</p>
        <div className="mt-2 flex items-center justify-between text-xs text-muted">
          <span>
            Docs {done}/{app.docs.length}
          </span>
          <span>{formatDate(app.submitted)}</span>
        </div>
      </button>
      {onMove && (
        <div className="mt-2 flex justify-between border-t border-border pt-2">
          <button onClick={() => onMove(-1)} disabled={idx === 0} className="rounded p-1 text-muted hover:text-foreground disabled:opacity-30" aria-label="Move to previous stage">
            <ChevronLeft className="size-4" />
          </button>
          <button onClick={() => onMove(1)} disabled={idx === appStages.length - 1} className="rounded p-1 text-muted hover:text-foreground disabled:opacity-30" aria-label="Move to next stage">
            <ChevronRight className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}
