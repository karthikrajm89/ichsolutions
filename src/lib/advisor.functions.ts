import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const recommendChecks = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ description: z.string().trim().min(15).max(2000) }).parse(data),
  )
  .handler(async ({ data }) => {
    const { runAdvisor } = await import("./advisor.server");
    try {
      return { ok: true as const, result: await runAdvisor(data.description) };
    } catch (e) {
      console.error(e);
      return {
        ok: false as const,
        error: e instanceof Error ? e.message : "Something went wrong.",
      };
    }
  });
