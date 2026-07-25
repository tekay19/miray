"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const t = useTranslations("contact.form");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/iletisim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("request_failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const fieldClass =
    "w-full border border-hairline bg-plaster px-4 py-3 text-sm text-ink placeholder:text-mist/70 focus:border-walnut";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="font-mono text-[10px] tracking-[0.2em] text-mist uppercase">
            {t("name")}
          </span>
          <input
            name="name"
            type="text"
            required
            className={fieldClass}
            disabled={status === "submitting"}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="font-mono text-[10px] tracking-[0.2em] text-mist uppercase">
            {t("email")}
          </span>
          <input
            name="email"
            type="email"
            required
            className={fieldClass}
            disabled={status === "submitting"}
          />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className="font-mono text-[10px] tracking-[0.2em] text-mist uppercase">
          {t("phone")}
        </span>
        <input
          name="phone"
          type="tel"
          className={fieldClass}
          disabled={status === "submitting"}
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className="font-mono text-[10px] tracking-[0.2em] text-mist uppercase">
          {t("message")}
        </span>
        <textarea
          name="message"
          rows={4}
          required
          placeholder={t("messagePlaceholder")}
          className={fieldClass}
          disabled={status === "submitting"}
        />
      </label>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 self-start bg-walnut px-7 py-3 text-sm tracking-[0.05em] text-plaster uppercase transition-colors hover:bg-ink disabled:opacity-60"
      >
        {status === "submitting" ? t("submitting") : t("submit")}
      </button>

      <div role="status" aria-live="polite">
        {status === "success" && (
          <p className="text-sm text-walnut">{t("success")}</p>
        )}
        {status === "error" && (
          <p className="text-sm text-red-700">{t("error")}</p>
        )}
      </div>
    </form>
  );
}
