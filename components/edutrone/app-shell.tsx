"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Bell, LogOut, Menu, Search, Sparkles, X } from "lucide-react";
import { Logo, PoweredByEvotrone } from "./logo";
import { ThemeToggle } from "./theme-provider";
import { CommandPalette } from "./command-palette";
import { AIAssistant } from "./ai-assistant";
import { Avatar, Badge, Button } from "@/components/ui";
import { navItems } from "@/lib/nav";
import { roleAccess } from "@/lib/auth/demo";
import { signOut } from "@/lib/auth/actions";
import type { Role } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export type ShellUser = { name: string; email: string; role: Role; title: string };

export function AppShell({ user, children }: { user: ShellUser; children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const allowed = navItems.filter((n) => roleAccess[user.role].includes(n.key));

  useEffect(() => setMobileOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "j") {
        e.preventDefault();
        setAiOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center px-5">
        <Logo href="/dashboard" size={28} />
      </div>
      <div className="px-3 pb-3">
        <div className="rounded-xl border border-border bg-background p-3">
          <p className="text-xs text-muted">Workspace</p>
          <p className="text-sm font-medium">Northside Academy</p>
          <Badge tone="accent" className="mt-2">Pro trial · 11 days left</Badge>
        </div>
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3" aria-label="Dashboard">
        {allowed.map((item) => {
          const active = item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <Link
              key={item.key}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2 text-sm",
                active ? "bg-primary text-on-primary" : "text-muted hover:bg-surface-2 hover:text-foreground",
              )}
            >
              <item.icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="space-y-3 p-3">
        <button
          onClick={() => setAiOpen(true)}
          className="flex w-full items-center gap-3 rounded-xl bg-brand-gradient p-[1px] text-left"
        >
          <span className="flex w-full items-center gap-3 rounded-[11px] bg-surface px-3 py-2.5 text-sm">
            <Sparkles className="size-4 text-accent-text" /> Ask EduTrone AI
            <kbd className="ml-auto text-[10px] text-muted">Ctrl J</kbd>
          </span>
        </button>
        <div className="flex justify-center">
          <PoweredByEvotrone />
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-dvh">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 border-r border-border bg-surface lg:block">{sidebar}</aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 border-r border-border bg-surface">
            <button className="absolute right-3 top-4 p-2 text-muted" onClick={() => setMobileOpen(false)} aria-label="Close navigation">
              <X className="size-5" />
            </button>
            {sidebar}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/85 px-4 backdrop-blur md:px-6">
          <button className="lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open navigation">
            <Menu className="size-5" />
          </button>
          <button
            onClick={() => setPaletteOpen(true)}
            className="flex h-10 max-w-md flex-1 items-center gap-2 rounded-xl border border-border bg-surface px-3 text-sm text-muted hover:text-foreground"
          >
            <Search className="size-4" />
            <span className="truncate">Search students, classes, actions…</span>
            <kbd className="ml-auto hidden rounded-md border border-border px-1.5 text-[10px] sm:inline">Ctrl K</kbd>
          </button>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setAiOpen(true)} className="hidden sm:inline-flex">
              <Sparkles className="text-accent-text" /> AI
            </Button>
            <button className="relative inline-flex size-9 items-center justify-center rounded-xl border border-border text-muted hover:text-foreground" aria-label="Notifications, 3 unread">
              <Bell className="size-4" />
              <span className="absolute right-2 top-2 size-2 rounded-full bg-accent" />
            </button>
            <ThemeToggle />
            <div className="hidden items-center gap-2 pl-2 md:flex">
              <Avatar name={user.name} />
              <div className="leading-tight">
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-muted">{user.title}</p>
              </div>
            </div>
            <form action={signOut}>
              <button className="inline-flex size-9 items-center justify-center rounded-xl text-muted hover:bg-surface-2 hover:text-foreground" aria-label="Sign out" title="Sign out / switch role">
                <LogOut className="size-4" />
              </button>
            </form>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8 animate-fade-up">{children}</main>
      </div>

      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} items={allowed} onAskAI={() => setAiOpen(true)} />
      <AIAssistant open={aiOpen} onClose={() => setAiOpen(false)} userName={user.name} role={user.role} />
    </div>
  );
}
