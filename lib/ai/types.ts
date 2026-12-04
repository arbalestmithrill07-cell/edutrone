import { z } from "zod";

export const aiFeatures = ["assistant", "enrollment-chatbot", "at-risk", "quiz-generator", "feedback", "parent-update"] as const;
export type AIFeature = (typeof aiFeatures)[number];

export const aiRequestSchema = z.object({
  feature: z.enum(aiFeatures),
  input: z.string().trim().min(1).max(4000),
  context: z
    .object({
      page: z.string().max(200).optional(),
      role: z.string().max(40).optional(),
      options: z.record(z.string(), z.string().max(200)).optional(),
    })
    .optional(),
});
export type AIRequest = z.infer<typeof aiRequestSchema>;

/** Provider interface — Anthropic in production, mock in development / demo. */
export interface AIProvider {
  name: string;
  stream(req: AIRequest, system: string): AsyncIterable<string>;
}
