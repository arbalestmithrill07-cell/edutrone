"use client";

import { useState } from "react";
import { Bot, Check, Copy, FileText, LineChart, Send, ShieldCheck, Wand2 } from "lucide-react";
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Label, Select, Textarea } from "@/components/ui";
import { RichText, useAIStream } from "./use-ai-stream";
import type { AIFeature } from "@/lib/ai/types";
import { cn } from "@/lib/utils";

const tools: { id: string; feature: AIFeature; label: string; icon: typeof Wand2; description: string }[] = [
  { id: "quiz", feature: "quiz-generator", label: "Quiz & Lesson Generator", icon: Wand2, description: "Quizzes, worksheets and lesson outlines from a topic" },
  { id: "feedback", feature: "feedback", label: "Feedback Assistant", icon: FileText, description: "Personalised, rubric-aligned feedback drafts" },
  { id: "parent", feature: "parent-update", label: "Parent Update Writer", icon: LineChart, description: "Weekly progress summaries per student" },
  { id: "chatbot", feature: "enrollment-chatbot", label: "Enrollment Chatbot", icon: Bot, description: "Preview the chatbot families see on your website" },
];

export function AITools({ initialTool, studentNames }: { initialTool?: string; studentNames: string[] }) {
  const [active, setActive] = useState(tools.find((t) => t.id === initialTool)?.id ?? "quiz");
  const tool = tools.find((t) => t.id === active)!;

  return (
    <div className="grid gap-4 lg:grid-cols-4">
      <nav className="flex gap-2 overflow-x-auto lg:flex-col" aria-label="AI tools">
        {tools.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            aria-current={t.id === active}
            className={cn(
              "flex min-w-56 items-start gap-3 rounded-2xl border p-3 text-left lg:min-w-0",
              t.id === active ? "border-primary bg-primary/10" : "border-border bg-surface hover:bg-surface-2",
            )}
          >
            <t.icon className="mt-0.5 size-5 shrink-0 text-accent-text" />
            <span>
              <span className="block text-sm font-medium">{t.label}</span>
              <span className="block text-xs text-muted">{t.description}</span>
            </span>
          </button>
        ))}
        <div className="hidden items-start gap-2 rounded-2xl border border-border p-3 text-xs text-muted lg:flex">
          <ShieldCheck className="size-4 shrink-0 text-success-text" /> Student data is never used to train AI. Token usage is logged per organization.
        </div>
      </nav>
      <div className="lg:col-span-3">
        {tool.id === "chatbot" ? <ChatbotPreview /> : <Generator key={tool.id} tool={tool} studentNames={studentNames} />}
      </div>
    </div>
  );
}

function Generator({ tool, studentNames }: { tool: (typeof tools)[number]; studentNames: string[] }) {
  const { output, loading, error, run, setOutput } = useAIStream();
  const [topic, setTopic] = useState("Photosynthesis");
  const [grade, setGrade] = useState("8");
  const [count, setCount] = useState("5");
  const [student, setStudent] = useState(studentNames[0]);
  const [work, setWork] = useState("The Giver shows that a world without pain is also a world without real joy. Jonas learns that memories make people human…");
  const [approved, setApproved] = useState(false);
  const [copied, setCopied] = useState(false);

  async function generate() {
    setApproved(false);
    if (tool.feature === "quiz-generator") await run(tool.feature, topic, { options: { grade, count } });
    else if (tool.feature === "feedback") await run(tool.feature, work, { options: { student } });
    else await run(tool.feature, `Weekly update for ${student}`, { options: { student } });
  }

  const needsReview = tool.feature !== "quiz-generator";

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Card>
        <CardHeader>
          <div>
            <CardTitle>{tool.label}</CardTitle>
            <CardDescription>{tool.description}</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {tool.feature === "quiz-generator" && (
            <>
              <div className="space-y-1.5">
                <Label htmlFor="topic">Topic</Label>
                <Input id="topic" value={topic} onChange={(e) => setTopic(e.target.value)} maxLength={120} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="grade">Grade level</Label>
                  <Select id="grade" value={grade} onChange={(e) => setGrade(e.target.value)}>
                    {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((g) => (
                      <option key={g} value={g}>Grade {g}</option>
                    ))}
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="count">Questions</Label>
                  <Select id="count" value={count} onChange={(e) => setCount(e.target.value)}>
                    {[3, 5, 8, 10].map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </Select>
                </div>
              </div>
            </>
          )}
          {tool.feature !== "quiz-generator" && (
            <div className="space-y-1.5">
              <Label htmlFor="student">Student</Label>
              <Select id="student" value={student} onChange={(e) => setStudent(e.target.value)}>
                {studentNames.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </Select>
            </div>
          )}
          {tool.feature === "feedback" && (
            <div className="space-y-1.5">
              <Label htmlFor="work">Student work (paste or summarise)</Label>
              <Textarea id="work" value={work} onChange={(e) => setWork(e.target.value)} maxLength={4000} className="min-h-36" />
            </div>
          )}
          <Button onClick={generate} disabled={loading} className="w-full">
            <Wand2 /> {loading ? "Generating…" : "Generate"}
          </Button>
        </CardContent>
      </Card>

      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Draft</CardTitle>
          {output && needsReview && (approved ? <Badge tone="success">Approved</Badge> : <Badge tone="accent">Needs review</Badge>)}
        </CardHeader>
        <CardContent className="flex flex-1 flex-col">
          <div className="min-h-64 flex-1 rounded-xl border border-border bg-background p-4" aria-live="polite">
            {error ? (
              <p className="text-sm text-danger-text">{error}</p>
            ) : output ? (
              <RichText text={output} />
            ) : (
              <p className="text-sm text-muted">Your draft will appear here.</p>
            )}
          </div>
          {output && !loading && (
            <div className="mt-3 flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  navigator.clipboard?.writeText(output);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1500);
                }}
              >
                {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy"}
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setOutput("")}>Discard</Button>
              {needsReview && (
                <Button size="sm" className="ml-auto" onClick={() => setApproved(true)} disabled={approved}>
                  <Send /> {approved ? "Queued to send (demo)" : "Approve & queue to send"}
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function ChatbotPreview() {
  const { loading, run } = useAIStream();
  const [msgs, setMsgs] = useState<{ role: "user" | "bot"; text: string }[]>([]);
  const [input, setInput] = useState("");

  async function send(text: string) {
    if (!text.trim() || loading) return;
    setInput("");
    setMsgs((m) => [...m, { role: "user", text }, { role: "bot", text: "" }]);
    await run("enrollment-chatbot", text, undefined, (full) =>
      setMsgs((m) => {
        const c = [...m];
        c[c.length - 1] = { role: "bot", text: full };
        return c;
      }),
    );
  }

  return (
    <Card className="mx-auto max-w-lg">
      <CardHeader>
        <div>
          <CardTitle>Enrollment Chatbot preview</CardTitle>
          <CardDescription>Embed on your website with one script tag (production release).</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80 space-y-3 overflow-y-auto rounded-xl border border-border bg-background p-3">
          {msgs.length === 0 && <p className="text-sm text-muted">Try: &ldquo;How much is tuition?&rdquo; or &ldquo;Can I book a tour?&rdquo;</p>}
          {msgs.map((m, i) => (
            <div key={i} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
              <div className={cn("max-w-[85%] rounded-2xl px-3 py-2", m.role === "user" ? "bg-primary text-on-primary text-sm" : "bg-surface-2")}>
                {m.role === "bot" ? <RichText text={m.text || "…"} /> : m.text}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {["What programs do you offer?", "How much is tuition?", "Can I book a tour?"].map((s) => (
            <button key={s} onClick={() => send(s)} className="rounded-full border border-border px-3 py-1 text-xs hover:bg-surface-2">{s}</button>
          ))}
        </div>
        <form
          className="mt-3 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
        >
          <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about programs, tuition, tours…" aria-label="Chat message" />
          <Button type="submit" size="icon" aria-label="Send" disabled={loading}><Send /></Button>
        </form>
      </CardContent>
    </Card>
  );
}
