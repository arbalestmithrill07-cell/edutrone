import { mockProvider } from "./mock";
import type { AIProvider } from "./types";

/**
 * Returns the active AI provider. Phase 1 always uses mock mode.
 * Phase 3 adds an Anthropic provider selected when ANTHROPIC_API_KEY is set
 * and AI_MOCK !== "true".
 */
export function getProvider(): AIProvider {
  return mockProvider;
}

export { systemPrompts } from "./prompts";
export * from "./types";
