"use client";

import { useCallback, useRef, useState } from "react";
import type { AIFeature } from "@/lib/ai/types";

export function useAIStream() {
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const run = useCallback(
    async (feature: AIFeature, input: string, context?: { page?: string; role?: string; options?: Record<string, string> }, onChunk?: (full: string) => void) => {
      abortRef.current?.abort();
      const ac = new AbortController();
      abortRef.current = ac;
      setOutput("");
      setError(null);
      setLoading(true);
      let full = "";
      try {
        const res = await fetch("/api/ai", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ feature, input, context }),
          signal: ac.signal,
        });
        if (!res.ok || !res.body) throw new Error(res.status === 429 ? "Too many requests — try again in a minute." : "Something went wrong.");
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          full += decoder.decode(value, { stream: true });
          setOutput(full);
          onChunk?.(full);
        }
      } catch (e) {
        if ((e as Error).name !== "AbortError") setError((e as Error).message);
      } finally {
        setLoading(false);
      }
      return full;
    },
    [],
  );

  return { output, loading, error, run, setOutput };
}

/** Minimal, safe markdown: **bold**, _italic_, line breaks, "- " bullets. No HTML injection. */
export function RichText({ text }: { text: string }) {
  return (
    <div className="space-y-1.5 text-sm leading-relaxed">
      {text.split("\n").map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-1" />;
        const bullet = line.startsWith("- ");
        const content = bullet ? line.slice(2) : line;
        const parts = content.split(/(\*\*[^*]+\*\*|_[^_]+_)/g).map((p, j) => {
          if (p.startsWith("**") && p.endsWith("**")) return <strong key={j}>{p.slice(2, -2)}</strong>;
          if (p.startsWith("_") && p.endsWith("_") && p.length > 2) return <em key={j} className="text-muted">{p.slice(1, -1)}</em>;
          return <span key={j}>{p}</span>;
        });
        return bullet ? (
          <div key={i} className="flex gap-2 pl-1">
            <span className="text-primary-text">•</span>
            <span>{parts}</span>
          </div>
        ) : (
          <p key={i} className="whitespace-pre-wrap">{parts}</p>
        );
      })}
    </div>
  );
}
