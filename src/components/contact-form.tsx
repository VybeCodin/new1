"use client";

import { FormEvent, useState } from "react";

type FormState = {
  error: string | null;
  success: string | null;
  pending: boolean;
};

const initialState: FormState = {
  error: null,
  success: null,
  pending: false,
};

export function ContactForm() {
  const [state, setState] = useState<FormState>(initialState);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ error: null, success: null, pending: true });

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = (await response.json()) as { error?: string; message?: string };

    if (!response.ok) {
      setState({
        error: result.error ?? "Something went wrong. Please email hello@sobytes.com directly.",
        success: null,
        pending: false,
      });
      return;
    }

    event.currentTarget.reset();
    setState({
      error: null,
      success: result.message ?? "Thanks. Your message has been sent.",
      pending: false,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] border border-black/5 bg-white p-7 shadow-[0_30px_80px_-48px_rgba(15,23,42,0.35)] sm:p-8">
      <div className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid gap-2 text-sm text-slate-700">
            Name
            <input
              required
              name="name"
              autoComplete="name"
              className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-slate-950 outline-none transition focus:border-blue-500 focus:bg-white"
              placeholder="Your name"
            />
          </label>
          <label className="grid gap-2 text-sm text-slate-700">
            Email
            <input
              required
              type="email"
              name="email"
              autoComplete="email"
              className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-slate-950 outline-none transition focus:border-blue-500 focus:bg-white"
              placeholder="you@company.com"
            />
          </label>
        </div>

        <label className="grid gap-2 text-sm text-slate-700">
          Company
          <input
            name="company"
            autoComplete="organization"
            className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-slate-950 outline-none transition focus:border-blue-500 focus:bg-white"
            placeholder="Company or organisation"
          />
        </label>

        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" />

        <label className="grid gap-2 text-sm text-slate-700">
          Project details
          <textarea
            required
            name="message"
            rows={6}
            className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition focus:border-blue-500 focus:bg-white"
            placeholder="Tell us what you are building, what is blocking you, and what a good outcome looks like."
          />
        </label>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={state.pending}
            className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {state.pending ? "Sending..." : "Send message"}
          </button>
          <p className="text-sm text-slate-500">Usually replies within 1 business day.</p>
        </div>

        {state.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
        {state.success ? <p className="text-sm text-emerald-600">{state.success}</p> : null}
      </div>
    </form>
  );
}
