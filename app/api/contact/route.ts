import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/validation/contact";
import { contactRateLimiter, getClientIp } from "@/lib/rate-limit";
import { getSupabaseServiceClient } from "@/lib/supabase/service";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const ip = getClientIp(request.headers);

  // Rate limit BEFORE parsing/validating body — cheapest check first.
  // Fail CLOSED on infrastructure errors (misconfigured/unreachable Redis):
  // an unhandled throw here would otherwise skip past the rate limiter
  // entirely and return Next.js's generic HTML error page instead of the
  // JSON error contract every other branch of this route uses.
  let withinLimit: boolean;
  try {
    ({ success: withinLimit } = await contactRateLimiter.limit(ip));
  } catch (err) {
    console.error("Rate limiter unavailable:", err);
    return NextResponse.json(
      { error: "Could not process your request right now. Please try again shortly." },
      { status: 503 }
    );
  }

  if (!withinLimit) {
    return NextResponse.json(
      { error: "Too many requests. Try again in a while." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form and try again.", issues: parsed.error.flatten() },
      { status: 422 }
    );
  }

  // Honeypot triggered — silently succeed so the bot doesn't learn anything,
  // but never persist or notify on this submission.
  if (parsed.data.company) {
    return NextResponse.json({ success: true });
  }

  const { name, email, message, sourcePage } = parsed.data;

  let insertError: { message: string } | null;
  try {
    const supabase = getSupabaseServiceClient();
    ({ error: insertError } = await supabase.from("contact_submissions").insert({
      name,
      email,
      message,
      source_page: sourcePage ?? null,
    }));
  } catch (err) {
    console.error("Supabase client/insert threw unexpectedly:", err);
    return NextResponse.json(
      { error: "Could not submit right now. Please try again shortly." },
      { status: 500 }
    );
  }

  if (insertError) {
    console.error("Supabase insert failed:", insertError.message);
    return NextResponse.json(
      { error: "Could not submit right now. Please try again shortly." },
      { status: 500 }
    );
  }

  // The database insert is the source of truth for "did we receive this
  // lead" — it already succeeded at this point. Email notification is a
  // secondary, best-effort side effect and must NOT be able to turn a
  // successful submission into an error response for the user. A Resend
  // outage should page the studio via logs, not cause a real lead to see
  // "something went wrong" and possibly double-submit or give up.
  if (process.env.RESEND_API_KEY) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: "ShagrowU Site <noreply@shagrowu.com>",
        to: process.env.STUDIO_NOTIFICATION_EMAIL ?? "hello@shagrowu.com",
        subject: `New inquiry from ${name}`,
        text: `From: ${name} <${email}>\nSource: ${sourcePage ?? "unknown"}\n\n${message}`,
      });
    } catch (err) {
      console.error("Email notification failed (submission was still saved):", err);
    }
  }

  return NextResponse.json({ success: true });
}
