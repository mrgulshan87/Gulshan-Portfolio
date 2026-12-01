import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactSubmissionSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255).transform((email) => email.toLowerCase()),
  message: z.string().trim().min(1).max(4000),
});

export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactSubmissionSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const oneMinuteAgo = new Date(Date.now() - 60_000).toISOString();

    const { count, error: rateLimitError } = await supabaseAdmin
      .from("contact_submissions")
      .select("id", { count: "exact", head: true })
      .eq("email", data.email)
      .gte("created_at", oneMinuteAgo);

    if (rateLimitError) {
      console.error("Could not check the contact submission limit.");
      return { success: false as const, reason: "temporarily_unavailable" as const };
    }

    if ((count ?? 0) > 0) {
      return { success: false as const, reason: "rate_limited" as const };
    }

    const { error: insertError } = await supabaseAdmin.from("contact_submissions").insert({
      name: data.name,
      email: data.email,
      message: data.message,
    });

    if (insertError) {
      console.error("Could not save the contact submission.");
      return { success: false as const, reason: "temporarily_unavailable" as const };
    }

    return { success: true as const };
  });