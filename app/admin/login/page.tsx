"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { signIn } from "./actions";

export default function AdminLoginPage() {
  const [state, formAction, isPending] = useActionState(signIn, null);

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg-primary px-6">
      <div className="w-full max-w-sm">
        <p className="font-mono text-xs tracking-widest text-fg-secondary">
          SHAGROWU ADMIN
        </p>
        <h1 className="mt-2 font-display text-3xl text-fg-primary">Sign in</h1>

        <form action={formAction} className="mt-10 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-mono text-xs tracking-widest text-fg-secondary">
              EMAIL
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="border-b border-border-strong bg-transparent py-2 text-fg-primary outline-none transition-colors focus:border-accent"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="font-mono text-xs tracking-widest text-fg-secondary">
              PASSWORD
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="border-b border-border-strong bg-transparent py-2 text-fg-primary outline-none transition-colors focus:border-accent"
            />
          </div>

          {state?.error && (
            <p role="alert" className="text-sm text-error">
              {state.error}
            </p>
          )}

          <Button type="submit" variant="primary" isLoading={isPending} className="self-start">
            Sign in
          </Button>
        </form>
      </div>
    </div>
  );
}
