"use client";

import type { FormEvent } from "react";
import { useTranslations } from "next-intl";
import { useFormSubmit } from "@/hooks/use-form-submit";
import { fieldClass, FieldLabel, FormStatusMessage } from "@/components/form-fields";
import { openWhatsAppWithMessage } from "@/lib/whatsapp-link";

export function PreAssessmentForm() {
  const t = useTranslations("preAssessment.form");
  const { status, submit } = useFormSubmit("/api/on-kesif");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    // Open synchronously (before any await) so the browser doesn't treat it
    // as a blocked popup — the visitor's own WhatsApp sends the message,
    // no Business API required.
    openWhatsAppWithMessage(
      [
        "Merhaba, web sitesi üzerinden ön keşif talebi oluşturdum.",
        "",
        `Ad: ${data.name}`,
        `E-posta: ${data.email}`,
        data.phone && `Telefon: ${data.phone}`,
        data.location && `Konum: ${data.location}`,
        data.message && `\nNot:\n${data.message}`,
      ]
        .filter(Boolean)
        .join("\n"),
    );

    if (await submit(data)) form.reset();
  }

  const disabled = status === "submitting";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <FieldLabel>{t("name")}</FieldLabel>
          <input name="name" type="text" required className={fieldClass} disabled={disabled} />
        </label>
        <label className="flex flex-col gap-2">
          <FieldLabel>{t("email")}</FieldLabel>
          <input name="email" type="email" required className={fieldClass} disabled={disabled} />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <FieldLabel>{t("phone")}</FieldLabel>
          <input name="phone" type="tel" className={fieldClass} disabled={disabled} />
        </label>
        <label className="flex flex-col gap-2">
          <FieldLabel>{t("location")}</FieldLabel>
          <input
            name="location"
            type="text"
            placeholder={t("locationPlaceholder")}
            className={fieldClass}
            disabled={disabled}
          />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <FieldLabel>{t("message")}</FieldLabel>
        <textarea
          name="message"
          rows={4}
          required
          placeholder={t("messagePlaceholder")}
          className={fieldClass}
          disabled={disabled}
        />
      </label>

      <button
        type="submit"
        disabled={disabled}
        className="mt-2 self-start bg-walnut px-7 py-3 text-sm tracking-[0.05em] text-plaster uppercase transition-colors hover:bg-ink disabled:opacity-60"
      >
        {disabled ? t("submitting") : t("submit")}
      </button>

      <FormStatusMessage status={status} successText={t("success")} errorText={t("error")} />
    </form>
  );
}
