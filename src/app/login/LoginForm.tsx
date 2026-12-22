"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;

      const nextPath = searchParams.get("next");
      const nextUrl = new URL(nextPath ?? "/", window.location.origin);
      const destination =
        nextUrl.origin === window.location.origin
          ? `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`
          : "/";
      router.replace(destination);
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to sign in."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="page-transition mx-auto w-full max-w-md">
      <div className="surface-card rounded-[30px] p-6 sm:p-9">
        <p className="metric-label">Finvise</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.05em] text-[#0a1f5c]">
          Welcome back
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#6d7280]">
          Sign in to view your account.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-5">
          <label className="flex flex-col gap-2 text-sm font-semibold text-[#1c1c1c]">
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="field-control px-4 py-3 text-base outline-none"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-semibold text-[#1c1c1c]">
            Password
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="field-control px-4 py-3 text-base outline-none"
            />
          </label>

          {errorMessage && (
            <p
              role="alert"
              className="rounded-xl border border-[#0047d6]/20 bg-[#0047d6]/[0.04] px-4 py-3 text-sm text-[#0a1f5c]"
            >
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="black-pill mt-1 px-5 py-3 text-sm font-semibold disabled:cursor-wait disabled:opacity-60"
          >
            {isSubmitting ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </section>
  );
}
