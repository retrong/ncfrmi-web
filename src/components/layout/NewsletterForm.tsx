"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "loading" | "success" | "error";

/**
 * Email signup. Replace the TODO with your API route / ESP call
 * (e.g. POST /api/newsletter).
 */
export function NewsletterForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = new FormData(form).get("email");
    if (typeof email !== "string" || !email) return;
    setStatus("loading");
    try {
      // TODO: await fetch("/api/newsletter", { method: "POST", body: JSON.stringify({ email }) });
      await new Promise((r) => setTimeout(r, 600));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <div className="flex gap-2">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          className="h-10 min-w-0 flex-1 rounded-md border border-white/30 bg-white px-3 text-sm text-ink placeholder:text-muted focus:outline-none"
        />
        <Button type="submit" variant="gold" disabled={status === "loading"}>
          {status === "loading" ? "Subscribing…" : "Subscribe"}
        </Button>
      </div>
      <p role="status" className="mt-2 min-h-5 text-xs text-brand-100">
        {status === "success" && "Thanks — please check your inbox to confirm."}
        {status === "error" && "Something went wrong. Please try again."}
      </p>
    </form>
  );
}
