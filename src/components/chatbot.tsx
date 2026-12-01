"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { siteConfig } from "@/lib/site-config";

type Message =
  | { role: "user"; text: string }
  | { role: "bot"; text: string; fallback?: boolean; suggestions?: string[] };

const greeting: Message = {
  role: "bot",
  text: `Hi, I'm ${siteConfig.chatbotName}. Ask me about our papers, labels, samples or our office.`,
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [busy, setBusy] = useState(false);

  async function ask(event?: FormEvent<HTMLFormElement>, preset?: string) {
    event?.preventDefault();
    const text = (preset ?? input).trim();
    if (!text || busy) return;

    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setBusy(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const body = await res.json();
      if (!res.ok || !body.ok) {
        setMessages((m) => [...m, { role: "bot", text: body.error ?? "Please try again in a moment.", fallback: true }]);
        return;
      }
      const r = body.result;
      if (r.kind === "answer") {
        setMessages((m) => [...m, { role: "bot", text: r.answer }]);
      } else {
        setMessages((m) => [
          ...m,
          { role: "bot", text: r.message, fallback: true, suggestions: r.suggestions },
        ]);
      }
    } catch {
      setMessages((m) => [...m, { role: "bot", text: "Connection problem. Please try again.", fallback: true }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <section
          aria-label={`${siteConfig.chatbotName} chat`}
          className="flex h-[480px] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl"
        >
          <header className="flex items-center justify-between border-b border-line px-4 py-3">
            <div>
              <p className="font-display text-lg font-semibold">{siteConfig.chatbotName}</p>
              <p className="text-xs text-muted">Quick answers from our team</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full px-3 py-1 text-sm text-muted hover:text-paper"
            >
              ✕
            </button>
          </header>

          <ul className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
            {messages.map((m, i) => (
              <li key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-6 ${
                    m.role === "user" ? "bg-accent text-accent-ink" : "bg-raised text-paper"
                  }`}
                >
                  <p>{m.text}</p>
                  {m.role === "bot" && m.fallback && (
                    <p className="mt-2">
                      <Link href="/contact" className="font-semibold text-accent underline-offset-4 hover:underline">
                        Send us an enquiry
                      </Link>
                    </p>
                  )}
                  {m.role === "bot" && m.suggestions && m.suggestions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {m.suggestions.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => ask(undefined, s)}
                          className="rounded-full border border-line px-3 py-1 text-xs hover:border-accent"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
            {busy && <li className="text-xs text-muted">Typing…</li>}
          </ul>

          <form onSubmit={(e) => ask(e)} className="flex gap-2 border-t border-line p-3">
            <label className="sr-only" htmlFor="chat-input">
              Your question
            </label>
            <input
              id="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={300}
              placeholder="Type your question"
              className="min-w-0 flex-1 rounded-full border border-line bg-ink px-4 py-2 text-sm placeholder:text-muted/60 focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="rounded-full bg-accent px-4 py-2 text-sm font-bold text-accent-ink disabled:opacity-50"
            >
              Ask
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-accent-ink shadow-xl hover:brightness-110"
      >
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent-ink" />
        Ask {siteConfig.chatbotName}
      </button>
    </div>
  );
}
