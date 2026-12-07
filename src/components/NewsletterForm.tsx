"use client";

import { useState } from "react";

/**
 * Newsletter signup placeholder — no real backend yet.
 * Validates the email client-side, shows inline errors, and confirms
 * with a success state announced via aria-live.
 */
export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("Enter a valid email address, like you@example.com.");
      return;
    }
    setError("");
    setDone(true);
  }

  if (done) {
    return (
      <div
        role="status"
        className="form-success rounded-2xl border border-forest/30 bg-surface p-6 text-left"
      >
        {/* Honest copy: there is no backend and nothing is stored, so this
            must not claim the reader is signed up or that an email is
            coming. The form is a placeholder until a provider is wired. */}
        <p className="font-display text-xl font-semibold text-forest">The weekly menu isn&rsquo;t ready to send yet.</p>
        <p className="mt-2 text-sm leading-6 text-muted">
          We&rsquo;re still setting it up. Until then, pick tonight&rsquo;s
          dinner from the recipes above.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto max-w-xl">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          placeholder="you@example.com…"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError("");
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "newsletter-note newsletter-error" : "newsletter-note"}
          className="min-h-12 flex-1 rounded-full border border-line-strong bg-surface px-5 text-base text-ink placeholder:text-muted focus:border-forest"
        />
        <button
          type="submit"
          className="min-h-12 rounded-full bg-forest px-6 text-base font-semibold text-white transition-[color,background-color,transform] duration-150 ease-out hover:bg-forest-deep active:scale-[0.96]"
        >
          Get the weekly menu
        </button>
      </div>
      <p id="newsletter-note" className="mt-3 text-xs leading-5 text-cream/80">
        One email a week, once the list is live. No spam, unsubscribe anytime.
      </p>
      {error ? (
        <p id="newsletter-error" role="alert" className="mt-2 text-sm font-medium text-terra-dark">
          {error}
        </p>
      ) : null}
    </form>
  );
}
