import { createOpenAI } from "@ai-sdk/openai";
import { streamText } from "ai";

export const ADVISOR_CHECKS = [
  "Employment verification",
  "Education verification",
  "Reference checks",
  "Identity verification",
  "Address verification",
  "Criminal record check",
] as const;

export type AdvisorResult = {
  recommended: { check: string; reason: string }[];
  summary: string;
};

const SYSTEM = `You are the enquiry assistant for ICH Solutions, a remote-only background verification (BGV) firm in Chennai, India.
Only these six remote/digital checks are offered: ${ADVISOR_CHECKS.join("; ")}.
Never recommend credit/financial checks, global watchlist checks, physical field visits, or anything outside the six. If asked, note those are not offered.
Never promise turnaround times or prices. Written candidate consent is always required before any check.
Given a prospective client's description of their hiring and verification needs, reply with ONLY a JSON object, no markdown:
{"recommended":[{"check":"<exact name from the list>","reason":"<one short sentence, specific to their role>"}],"summary":"<an enquiry summary of 60-110 words written in first person from the client to ICH Solutions: roles, volume, locations, urgency and the checks requested>"}`;

export async function runAdvisor(description: string): Promise<AdvisorResult> {
  const apiKey = process.env['LOVABLE_API_KEY'];
  if (!apiKey) throw new Error("AI assistant is not configured.");

  let runId: string | undefined;
  const provider = createOpenAI({
    baseURL: "https://ai.gateway.lovable.dev/v1",
    apiKey,
    headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    fetch: async (input, init) => {
      const headers = new Headers(init?.headers);
      if (runId) headers.set("X-Lovable-AIG-Run-ID", runId);
      const res = await fetch(input, { ...init, headers });
      runId ??= res.headers.get("X-Lovable-AIG-Run-ID") ?? undefined;
      return res;
    },
  });

  let streamError: unknown;
  const result = streamText({
    model: provider.responses("openai/gpt-6-astra"),
    system: SYSTEM,
    prompt: description,
    onError: ({ error }) => {
      streamError = error;
    },
    providerOptions: {
      openai: {
        forceReasoning: true,
        reasoningEffort: "low",
        reasoningSummary: "auto",
        store: false,
        include: ["reasoning.encrypted_content"],
      },
    },
  });

  const text = await result.text;
  if (streamError || !text) {
    const status = (streamError as { statusCode?: number })?.statusCode;
    if (status === 429) throw new Error("The assistant is busy. Please try again in a minute.");
    if (status === 402 || status === 403)
      throw new Error("The assistant is temporarily unavailable. Please fill in the form directly.");
    throw new Error("The assistant couldn't prepare a recommendation. Please try again.");
  }

  const json = text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1);
  const parsed = JSON.parse(json) as AdvisorResult;
  const allowed = new Set<string>(ADVISOR_CHECKS);
  return {
    recommended: (parsed.recommended ?? []).filter((r) => allowed.has(r.check)),
    summary: String(parsed.summary ?? "").trim(),
  };
}
