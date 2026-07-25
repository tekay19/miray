"use client";

import type { FormEvent } from "react";
import { useTranslations } from "next-intl";
import { useFormSubmit } from "@/hooks/use-form-submit";
import { fieldClass, FieldLabel, FormStatusMessage } from "@/components/form-fields";

export function ContactForm() {
  const t = useTranslations("contact.form");
  const { status, submit } = useFormSubmit("/api/iletisim");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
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

      <label className="flex flex-col gap-2">
        <FieldLabel>{t("phone")}</FieldLabel>
        <input name="phone" type="tel" className={fieldClass} disabled={disabled} />
      </label>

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
