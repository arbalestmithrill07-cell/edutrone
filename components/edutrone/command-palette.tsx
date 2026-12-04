"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { Sparkles, UserRound } from "lucide-react";
import type { NavItem } from "@/lib/nav";
import { students } from "@/lib/mock-data";

export function CommandPalette({
  open,
  onOpenChange,
  items,
  onAskAI,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  items: NavItem[];
  onAskAI: () => void;
}) {
  const router = useRouter();
  const go = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };
  return (
    <Command.Dialog
      open={open}
      onOpenChange={onOpenChange}
      label="Command palette"
      overlayClassName="fixed inset-0 z-50 bg-black/60"
      contentClassName="fixed left-1/2 top-[15vh] z-50 w-[92vw] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
    >
      <Command.Input
        placeholder="Type a command or search…"
        className="h-14 w-full border-b border-border bg-transparent px-4 text-sm outline-none placeholder:text-muted"
      />
      <Command.List className="max-h-[50vh] overflow-y-auto p-2">
        <Command.Empty className="p-6 text-center text-sm text-muted">No results.</Command.Empty>
        <Command.Group heading="Navigate" className="text-xs text-muted [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5">
          {items.map((i) => (
            <Command.Item
              key={i.key}
              value={`${i.label} ${i.description}`}
              onSelect={() => go(i.href)}
              className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground data-[selected=true]:bg-surface-2"
            >
              <i.icon className="size-4 text-muted" />
              {i.label}
              <span className="ml-auto truncate text-xs text-muted">{i.description}</span>
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading="Actions" className="text-xs text-muted [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5">
          <Command.Item
            onSelect={() => {
              onOpenChange(false);
              onAskAI();
            }}
            className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground data-[selected=true]:bg-surface-2"
          >
            <Sparkles className="size-4 text-accent-text" /> Ask EduTrone AI
          </Command.Item>
        </Command.Group>
        {items.some((i) => i.key === "gradebook") && (
          <Command.Group heading="Students" className="text-xs text-muted [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5">
            {students.slice(0, 40).map((s) => (
              <Command.Item
                key={s.id}
                value={`student ${s.name}`}
                onSelect={() => go(`/dashboard/gradebook?student=${s.id}`)}
                className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-sm text-foreground data-[selected=true]:bg-surface-2"
              >
                <UserRound className="size-4 text-muted" /> {s.name}
                <span className="ml-auto text-xs text-muted">Grade {s.gradeLevel}</span>
              </Command.Item>
            ))}
          </Command.Group>
        )}
      </Command.List>
    </Command.Dialog>
  );
}
