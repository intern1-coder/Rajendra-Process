"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { siteConfig } from "@/lib/site-config";

type FieldErrors = Record<string, string[] | undefined>;
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success"; id: string | null }
  | { kind: "error"; message: string; fields?: FieldErrors };

const inputClass =
  "mt-2 w-full rounded-lg border border-line bg-ink px-4 py-3 text-paper placeholder:text-muted/60 focus:border-accent focus:outline-none";

export function EnquiryForm() {
  // The button stays disabled until hydration, so the form cannot be sent before the script runs.
  // False on the server and during hydration, true once the client has mounted.
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ kind: "sending" });

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json();
      if (res.ok && body.ok) {
        form.reset();
        setStatus({ kind: "success", id: body.id ?? null });
      } else {
        setStatus({ kind: "error", message: body.error ?? "Something went wrong.", fields: body.fields });
      }
    } catch {
      setStatus({ kind: "error", message: "Network error. Please try again or call us." });
    }
  }

  const fieldError = (name: string) =>
    status.kind === "error" && status.fields?.[name]?.[0] ? (
      <p className="mt-1 text-sm text-danger">{status.fields[name]?.[0]}</p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-2xl border border-line bg-panel p-6 md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm font-semibold">
          Full name *
          <input name="fullName" required autoComplete="name" className={inputClass} />
          {fieldError("fullName")}
        </label>
        <label className="block text-sm font-semibold">
          Company name
          <input name="companyName" autoComplete="organization" className={inputClass} />
        </label>
        <label className="block text-sm font-semibold">
          Mobile number *
          <input name="phone" type="tel" required autoComplete="tel" placeholder="+91" className={inputClass} />
          {fieldError("phone")}
        </label>
        <label className="block text-sm font-semibold">
          Email *
          <input name="email" type="email" required autoComplete="email" className={inputClass} />
          {fieldError("email")}
        </label>
        <label className="block text-sm font-semibold">
          Enquiry type *
          <select name="enquiryType" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              Choose one
            </option>
            {siteConfig.enquiryTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {fieldError("enquiryType")}
        </label>
        <label className="block text-sm font-semibold">
          Project location
          <input name="projectLocation" className={inputClass} />
        </label>
      </div>

      <label className="block text-sm font-semibold">
        Tell us about your requirement
        <textarea name="message" rows={5} maxLength={2000} className={inputClass} />
      </label>

      {/* Honeypot: hidden from people, filled only by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <button
          type="submit"
          disabled={!ready || status.kind === "sending"}
          className="rounded-full bg-accent px-8 py-3 text-sm font-bold text-accent-ink transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {status.kind === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        <p role="status" aria-live="polite" className="text-sm">
          {status.kind === "success" && <span className="text-signal">Thank you. Our team will reply soon.</span>}
          {status.kind === "error" && <span className="text-danger">{status.message}</span>}
        </p>
      </div>
    </form>
  );
}
