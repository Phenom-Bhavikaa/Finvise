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
    <section className="page-transition mx-auto mt-8 w-full max-w-md">
      <div className="arcade-panel border-[#ff3cac] p-5 sm:p-7">
        <p className="arcade-kicker text-[#2de2e6]">PLAYER ACCESS</p>
        <h1 className="arcade-heading mt-3 text-sm leading-relaxed text-[#ffd319] sm:text-base">
          SIGN IN
        </h1>
        <p className="mt-3 text-lg text-[#c5bddb]">
          Use your existing Finvise account to continue.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-lg text-[#c5bddb]">
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="border-2 border-[#625773] bg-[#0f0a1f] px-3 py-2 text-lg text-[#fff3ce] outline-none focus:border-[#2de2e6]"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-lg text-[#c5bddb]">
            Password
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="border-2 border-[#625773] bg-[#0f0a1f] px-3 py-2 text-lg text-[#fff3ce] outline-none focus:border-[#2de2e6]"
            />
          </label>

          {errorMessage && (
            <p
              role="alert"
              className="border border-[#ff5964] bg-[#321323] px-3 py-2 text-lg text-[#ff8b91]"
            >
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="arcade-button mt-1 border-2 border-[#2de2e6] bg-[#12313a] px-4 py-3 font-pixel-heading text-[9px] text-[#2de2e6] disabled:cursor-wait disabled:opacity-60 sm:text-[10px]"
          >
            {isSubmitting ? "SIGNING IN..." : "START GAME"}
          </button>
        </form>
      </div>
    </section>
  );
}
