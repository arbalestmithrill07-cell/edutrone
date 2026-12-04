import type { AIProvider, AIRequest } from "./types";
import { atRiskStudents, kpis, applications, assignments } from "@/lib/mock-data";

/** Deterministic, context-aware responses so the demo works without API keys. */
function respond(req: AIRequest): string {
  const q = req.input.toLowerCase();
  const page = req.context?.page ?? "/dashboard";
  const opts = req.context?.options ?? {};

  switch (req.feature) {
    case "quiz-generator": {
      const topic = req.input;
      const grade = opts.grade ?? "8";
      const n = Number(opts.count ?? 5);
      const qs = Array.from({ length: n }, (_, i) => {
        const kinds = [
          `Define the key idea behind ${topic} in your own words.`,
          `Which of the following best describes ${topic}?\n   a) A cause  b) An effect  c) A process  d) A rule`,
          `Give one real-world example of ${topic}.`,
          `True or false: ${topic} only applies in a classroom setting.`,
          `Explain how ${topic} connects to something you learned earlier this term.`,
          `List two common mistakes students make with ${topic}.`,
        ];
        return `${i + 1}. ${kinds[i % kinds.length]}`;
      });
      return `**Quiz: ${topic}** (Grade ${grade}, ${n} questions)\n\n${qs.join("\n")}\n\n**Answer key**\n${qs
        .map((_, i) => `${i + 1}. Model answer — accept responses that show understanding of ${topic}.`)
        .join("\n")}\n\n_Mock mode — connect the Claude API for tailored questions._`;
    }
    case "feedback": {
      const student = opts.student ?? "the student";
      return `**Draft feedback for ${student.split(" ")[0]}** _(for teacher review)_\n\n🌟 **Strength:** You explained your reasoning clearly and supported your main point with evidence from the text.\n\n🎯 **To improve:** Your conclusion repeats the introduction — try ending with what the reader should take away.\n\n➡️ **Next step:** Before you hand in your next piece, read your last paragraph aloud and ask “so what?”.\n\n_Rubric: Understanding 4/4 · Accuracy 3/4 · Presentation 3/4 · Effort 4/4_`;
    }
    case "parent-update": {
      const student = opts.student ?? "your child";
      const first = student.split(" ")[0];
      return `**Weekly update — ${student}** _(draft, pending teacher review)_\n\nHi! Here’s how ${first}’s week went.\n\n**Attendance:** Present all 5 days — wonderful consistency.\n**Highlights:** ${first} contributed thoughtful ideas in the class discussion on The Giver and scored 88% on the Algebra quiz.\n**Working on:** Finishing homework on time — one worksheet is still outstanding.\n**How to help at home:** Ask ${first} to show you their planner on Sunday evenings and pick a set homework time.\n\nThank you for your support!\n— Ms. Brooks`;
    }
    case "enrollment-chatbot": {
      if (q.includes("tour")) return "I’d love to set up a campus tour! We have openings on **Tuesday at 10:00** and **Thursday at 2:00**. Which works best? I’ll just need the student’s name and a guardian email.";
      if (q.includes("price") || q.includes("tuition") || q.includes("cost"))
        return "Tuition for the High School program is **$7,500/year**, payable monthly. Sibling and early-enrollment discounts are available. Would you like me to start an application?";
      return "Hi! I’m the Northside Academy enrollment assistant. I can answer questions about our programs (Middle School, High School, STEM Academy, Tutoring and Summer Coding Camp), share tuition info, or **book a campus tour**. What would you like to know?";
    }
    case "at-risk": {
      return atRiskStudents
        .slice(0, 3)
        .map((s) => `**${s.name}** (risk ${s.riskScore}) — ${s.riskReasons.join(", ")}. Suggest: counselor check-in and a guardian call this week.`)
        .join("\n\n");
    }
    case "assistant":
    default: {
      if (q.includes("risk") || page.includes("attendance")) {
        const top = atRiskStudents.slice(0, 3);
        return `There are **${atRiskStudents.length} students** flagged as at-risk. The top three:\n\n${top
          .map((s) => `- **${s.name}** · risk ${s.riskScore} · ${s.riskReasons.join(", ")}`)
          .join("\n")}\n\n**Suggested action:** create counselor tasks and draft guardian notes for review. Want me to set that up as an automation?`;
      }
      if (q.includes("enroll") || page.includes("enrollment")) {
        const pending = applications.filter((a) => a.stage === "Documents").length;
        return `You have **${applications.length} active applications**. **${pending}** are waiting on documents — the most common missing item is the immunization record.\n\n**Suggested action:** send a document reminder to those families (a template is ready in Automations).`;
      }
      if (q.includes("grade") || q.includes("assignment") || page.includes("gradebook")) {
        const low = [...assignments].sort((a, b) => a.submitted / a.total - b.submitted / b.total)[0];
        return `Completion is lowest on **${low.title}** (${low.submitted}/${low.total} submitted). Average grade across assignments is **${Math.round(
          assignments.reduce((a, x) => a + x.avg, 0) / assignments.length,
        )}%**.\n\n**Suggested action:** turn on the “Missing assignment nudge” automation for this class.`;
      }
      const k = kpis();
      return `Here’s your snapshot today:\n\n${k.map((x) => `- **${x.label}:** ${x.value} (${x.delta} ${x.hint})`).join("\n")}\n\nAsk me about at-risk students, enrollment, attendance or grades — or say “draft a parent update”.`;
    }
  }
}

export const mockProvider: AIProvider = {
  name: "mock",
  async *stream(req) {
    const text = respond(req);
    const words = text.split(/(\s+)/);
    for (const w of words) {
      yield w;
      await new Promise((r) => setTimeout(r, 12));
    }
  },
};
