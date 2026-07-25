"use client";

import type { FormEvent } from "react";
import { useTranslations } from "next-intl";
import { useFormSubmit } from "@/hooks/use-form-submit";
import { fieldClass, FieldLabel, FormStatusMessage } from "@/components/form-fields";

const TIME_SLOTS = ["10:00", "11:00", "13:00", "14:00", "15:00", "16:00"];

function tomorrowIso() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function PreAssessmentForm() {
  const t = useTranslations("preAssessment.form");
  const { status, submit } = useFormSubmit("/api/on-kesif");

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

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <FieldLabel>{t("area")}</FieldLabel>
          <input name="area" type="number" min={0} className={fieldClass} disabled={disabled} />
        </label>
        <label className="flex flex-col gap-2">
          <FieldLabel>{t("serviceType")}</FieldLabel>
          <select name="serviceType" required defaultValue="" className={fieldClass} disabled={disabled}>
            <option value="" disabled>
              {t("serviceTypePlaceholder")}
            </option>
            <option value={t("serviceOptions.renovation")}>{t("serviceOptions.renovation")}</option>
            <option value={t("serviceOptions.turnkey")}>{t("serviceOptions.turnkey")}</option>
            <option value={t("serviceOptions.consulting")}>{t("serviceOptions.consulting")}</option>
          </select>
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <FieldLabel>{t("date")}</FieldLabel>
          <input
            name="date"
            type="date"
            required
            min={tomorrowIso()}
            className={fieldClass}
            disabled={disabled}
          />
        </label>
        <label className="flex flex-col gap-2">
          <FieldLabel>{t("time")}</FieldLabel>
          <select name="time" required defaultValue="" className={fieldClass} disabled={disabled}>
            <option value="" disabled>
              {t("timePlaceholder")}
            </option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <FieldLabel>{t("meetingType")}</FieldLabel>
        <select
          name="meetingType"
          defaultValue={t("meetingOptions.onsite")}
          className={fieldClass}
          disabled={disabled}
        >
          <option value={t("meetingOptions.onsite")}>{t("meetingOptions.onsite")}</option>
          <option value={t("meetingOptions.online")}>{t("meetingOptions.online")}</option>
        </select>
      </label>

      <label className="flex flex-col gap-2">
        <FieldLabel>{t("message")}</FieldLabel>
        <textarea
          name="message"
          rows={4}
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
