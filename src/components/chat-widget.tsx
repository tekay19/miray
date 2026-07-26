"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";

type Message = { role: "user" | "assistant"; content: string };
type Status = "idle" | "sending" | "error" | "unavailable" | "rateLimited";

// Client-side backstop so a single tab can't loop-submit past the server
// limit; the server (src/app/api/asistan/route.ts) is the real cap.
const MAX_SESSION_MESSAGES = 20;

export function ChatWidget() {
  const t = useTranslations("assistant");
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, status]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = input.trim();
    if (!text || status === "sending") return;
    if (messages.length >= MAX_SESSION_MESSAGES) {
      setStatus("rateLimited");
      return;
    }

    const nextMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setStatus("sending");

    try {
      const res = await fetch("/api/asistan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      if (res.status === 429) {
        setStatus("rateLimited");
        return;
      }
      if (res.status === 503) {
        setStatus("unavailable");
        return;
      }
      if (!res.ok) throw new Error("request_failed");

      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="fixed left-5 bottom-5 z-50 sm:left-8 sm:bottom-8">
      {open && (
        <div className="mb-4 flex h-[70vh] max-h-[560px] w-[92vw] max-w-sm flex-col border border-hairline bg-canvas shadow-xl">
          <div className="flex items-center justify-between border-b border-hairline bg-ink px-4 py-3 text-plaster">
            <span className="font-display-normal text-sm">{t("title")}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t("toggleClose")}
              className="text-plaster/70 hover:text-plaster"
            >
              ✕
            </button>
          </div>

          <div
            ref={listRef}
            className="flex-1 space-y-3 overflow-y-auto p-4"
          >
            <div className="max-w-[85%] border border-hairline bg-plaster px-3 py-2 text-sm text-ink">
              {t("greeting")}
            </div>
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] px-3 py-2 text-sm ${
                  m.role === "user"
                    ? "ml-auto bg-walnut text-plaster"
                    : "border border-hairline bg-plaster text-ink"
                }`}
              >
                {m.content}
              </div>
            ))}
            {status === "sending" && (
              <div className="max-w-[85%] border border-hairline bg-plaster px-3 py-2 text-sm text-mist italic">
                {t("thinking")}
              </div>
            )}
            {status === "error" && (
              <div className="max-w-[85%] border border-hairline bg-plaster px-3 py-2 text-sm text-red-700">
                {t("error")}
              </div>
            )}
            {status === "unavailable" && (
              <div className="max-w-[85%] border border-hairline bg-plaster px-3 py-2 text-sm text-red-700">
                {t("unavailable")}
              </div>
            )}
            {status === "rateLimited" && (
              <div className="max-w-[85%] border border-hairline bg-plaster px-3 py-2 text-sm text-red-700">
                {t("rateLimited")}
              </div>
            )}
          </div>

          <p className="border-t border-hairline px-4 py-2 text-[11px] text-mist italic">
            {t("disclaimer")}
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex gap-2 border-t border-hairline p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("placeholder")}
              disabled={status === "sending" || status === "unavailable" || status === "rateLimited"}
              className="w-full border border-hairline bg-plaster px-3 py-2 text-sm text-ink placeholder:text-mist/70 focus:border-walnut disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={
                status === "sending" ||
                status === "unavailable" ||
                status === "rateLimited" ||
                !input.trim()
              }
              className="shrink-0 bg-walnut px-4 py-2 text-xs tracking-[0.05em] text-plaster uppercase transition-colors hover:bg-ink disabled:opacity-60"
            >
              {t("send")}
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? t("toggleClose") : t("toggleOpen")}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-walnut text-plaster shadow-lg transition-colors hover:bg-ink"
      >
        {open ? (
          <span className="text-xl">✕</span>
        ) : (
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
            <path d="M4 4h16v12H8l-4 4z" />
          </svg>
        )}
      </button>
    </div>
  );
}
