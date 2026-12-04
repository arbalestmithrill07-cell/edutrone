"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Send, Sparkles, X } from "lucide-react";
import { navForPath } from "@/lib/nav";
import { Button } from "@/components/ui";
import { RichText, useAIStream } from "./use-ai-stream";
import type { Role } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "assistant"; text: string };

const suggestionsByPage: Record<string, string[]> = {
  overview: ["Give me today's snapshot", "Who is at risk this week?", "How is enrollment trending?"],
  enrollment: ["Which applications are missing documents?", "Summarise the pipeline"],
  attendance: ["Which students have attendance below 85%?", "Who is at risk?"],
  gradebook: ["Which assignment has the lowest completion?", "Show grade trends"],
  default: ["Give me today's snapshot", "Who is at risk this week?"],
};

export function AIAssistant({ open, onClose, userName, role }: { open: boolean; onClose: () => void; userName: string; role: Role }) {
  const pathname = usePathname();
  const page = navForPath(pathname);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const { loading, run } = useAIStream();
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [messages]);
  useEffect(() => {
    if (open) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  async function ask(text: string) {
    if (!text.trim() || loading) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", text }, { role: "assistant", text: "" }]);
    await run("assistant", text, { page: pathname, role }, (full) =>
      setMessages((m) => {
        const copy = [...m];
        copy[copy.length - 1] = { role: "assistant", text: full };
        return copy;
      }),
    );
  }

  const suggestions = suggestionsByPage[page.key] ?? suggestionsByPage.default;

  return (
    <>
      <div
        className={cn("fixed inset-0 z-40 bg-black/40 transition-opacity", open ? "opacity-100" : "pointer-events-none opacity-0")}
        onClick={onClose}
        aria-hidden
      />
      <aside
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-surface shadow-2xl transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="EduTrone AI assistant"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="flex items-center gap-3 border-b border-border p-4">
          <span className="inline-flex size-9 items-center justify-center rounded-xl bg-brand-gradient">
            <Sparkles className="size-4 text-on-accent" />
          </span>
          <div className="flex-1">
            <p className="font-semibold">EduTrone AI</p>
            <p className="text-xs text-muted">Context: {page.label}</p>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 text-muted hover:bg-surface-2" aria-label="Close assistant">
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {messages.length === 0 && (
            <div className="space-y-4">
              <p className="text-sm">
                Hi {userName.split(" ")[0]} 👋 I can answer questions about your workspace and suggest next steps for{" "}
                <span className="font-medium">{page.label}</span>.
              </p>
              <div className="flex flex-col gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => ask(s)}
                    className="rounded-xl border border-border px-3 py-2 text-left text-sm hover:border-primary hover:bg-surface-2"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[90%] rounded-2xl px-4 py-3",
                  m.role === "user" ? "bg-primary text-on-primary" : "border border-border bg-background",
                )}
              >
                {m.role === "assistant" ? m.text ? <RichText text={m.text} /> : <TypingDots /> : <p className="text-sm">{m.text}</p>}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <form
          className="flex gap-2 border-t border-border p-4"
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about students, classes, enrollment…"
            className="h-10 flex-1 rounded-xl border border-border bg-background px-3 text-sm"
            aria-label="Message"
          />
          <Button type="submit" size="icon" disabled={loading || !input.trim()} aria-label="Send">
            <Send />
          </Button>
        </form>
        <p className="px-4 pb-3 text-[11px] text-muted">Demo mode · AI never trains on student data · Drafts require staff review.</p>
      </aside>
    </>
  );
}

function TypingDots() {
  return (
    <span className="flex gap-1 py-1" aria-label="Thinking">
      {[0, 1, 2].map((i) => (
        <span key={i} className="size-1.5 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${i * 120}ms` }} />
      ))}
    </span>
  );
}
