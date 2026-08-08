"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormValues } from "@/lib/validation/contact";
import { Button } from "@/components/ui/Button";

type SubmitState = "idle" | "success" | "error";

export function ContactForm() {
  const pathname = usePathname();
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  async function onSubmit(values: ContactFormValues) {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, sourcePage: pathname }),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        setServerError(data?.error ?? "Something went wrong. Please try again.");
        setSubmitState("error");
        return;
      }

      setSubmitState("success");
      reset();
    } catch {
      setServerError("Network error — check your connection and try again.");
      setSubmitState("error");
    }
  }

  if (submitState === "success") {
    return (
      <div
        role="status"
        className="rounded-none border border-success/40 bg-success/10 p-8 text-center"
      >
        <p className="font-display text-xl text-fg-primary">Message sent.</p>
        <p className="mt-2 text-sm text-fg-secondary">
          We reply within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
      {/* Honeypot — visually hidden, never reachable by real keyboard users */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("company")}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="font-mono text-xs tracking-widest text-fg-secondary">
          NAME
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className="border-b border-border-strong bg-transparent py-2 text-fg-primary outline-none transition-colors focus:border-accent"
          {...register("name")}
        />
        {errors.name && (
          <p id="name-error" role="alert" className="text-xs text-error">
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="font-mono text-xs tracking-widest text-fg-secondary">
          EMAIL
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="border-b border-border-strong bg-transparent py-2 text-fg-primary outline-none transition-colors focus:border-accent"
          {...register("email")}
        />
        {errors.email && (
          <p id="email-error" role="alert" className="text-xs text-error">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="font-mono text-xs tracking-widest text-fg-secondary">
          PROJECT DETAILS
        </label>
        <textarea
          id="message"
          rows={5}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="resize-none border-b border-border-strong bg-transparent py-2 text-fg-primary outline-none transition-colors focus:border-accent"
          {...register("message")}
        />
        {errors.message && (
          <p id="message-error" role="alert" className="text-xs text-error">
            {errors.message.message}
          </p>
        )}
      </div>

      {submitState === "error" && serverError && (
        <p role="alert" className="text-sm text-error">
          {serverError}
        </p>
      )}

      <Button type="submit" variant="primary" isLoading={isSubmitting} className="self-start">
        Send message
      </Button>
    </form>
  );
}
