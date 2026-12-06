"use client";

import { useActionState, useEffect, useState } from "react";
import {
  submitContact,
  type ContactFormState,
} from "@/app/actions";
import { site, type ContactPackageValue } from "@/lib/site";
import { Button } from "./ui/Button";

const initialState: ContactFormState = { ok: false };

function readPackageFromLocation(): ContactPackageValue | "" {
  if (typeof window === "undefined") return "";

  const fromSearch = new URLSearchParams(window.location.search).get("package");
  if (fromSearch && isPackageValue(fromSearch)) return fromSearch;

  const hash = window.location.hash;
  const queryIndex = hash.indexOf("?");
  if (queryIndex === -1) return "";

  const fromHash = new URLSearchParams(hash.slice(queryIndex + 1)).get(
    "package",
  );
  return fromHash && isPackageValue(fromHash) ? fromHash : "";
}

function isPackageValue(value: string): value is ContactPackageValue {
  return site.contact.packageOptions.some((option) => option.value === value);
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState,
  );
  const [selectedPackage, setSelectedPackage] = useState<
    ContactPackageValue | ""
  >("");

  useEffect(() => {
    function syncPackage() {
      const value = readPackageFromLocation();
      if (value) setSelectedPackage(value);
    }

    syncPackage();
    window.addEventListener("hashchange", syncPackage);
    return () => window.removeEventListener("hashchange", syncPackage);
  }, []);

  if (state.ok) {
    return (
      <div
        className="flex h-full min-h-[320px] flex-col justify-center gap-4 border border-[rgba(226,190,92,0.35)] bg-card p-10"
        role="status"
      >
        <h3 className="font-display text-[32px] text-ink">Application sent</h3>
        <p className="text-muted">
          {state.message ??
            "Thanks — your application was sent. We'll get back to you soon."}
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="relative flex h-full flex-col gap-5 border border-[rgba(226,190,92,0.35)] bg-card p-10"
      noValidate
    >
      <h3 className="font-display mb-1 text-[32px] text-ink">
        {site.contact.formTitle}
      </h3>

      <div
        className="pointer-events-none absolute left-0 top-0 h-px w-px -translate-x-full overflow-hidden opacity-0"
        aria-hidden="true"
      >
        <label htmlFor="website-field">Website</label>
        <input
          id="website-field"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-5">
        <Field
          label="NAME"
          name="name"
          required
          autoComplete="name"
          placeholder="Your full name"
          error={state.fieldErrors?.name}
        />
        <Field
          label="EMAIL"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          error={state.fieldErrors?.email}
        />
      </div>

      <label className="flex flex-col gap-2 text-xs font-semibold tracking-[0.18em] text-muted">
        PACKAGE
        <select
          name="package"
          value={selectedPackage}
          onChange={(event) =>
            setSelectedPackage(event.target.value as ContactPackageValue | "")
          }
          aria-invalid={Boolean(state.fieldErrors?.package)}
          aria-describedby={
            state.fieldErrors?.package ? "package-error" : undefined
          }
          className="min-h-[50px] border border-white/16 bg-bg px-4 font-sans text-[15px] tracking-normal text-ink"
        >
          <option value="" disabled>
            Select a package
          </option>
          {site.contact.packageOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {state.fieldErrors?.package ? (
          <span id="package-error" className="text-[12px] font-medium tracking-normal text-gold">
            {state.fieldErrors.package}
          </span>
        ) : null}
      </label>

      <label className="flex flex-col gap-2 text-xs font-semibold tracking-[0.18em] text-muted">
        YOUR GOAL
        <textarea
          name="goal"
          rows={4}
          placeholder="Tell us where you are now and where you want to be"
          aria-invalid={Boolean(state.fieldErrors?.goal)}
          aria-describedby={state.fieldErrors?.goal ? "goal-error" : undefined}
          className="resize-y border border-white/16 bg-bg px-4 py-3.5 font-sans text-[15px] leading-normal tracking-normal text-ink placeholder:text-[#7D776C]"
        />
        {state.fieldErrors?.goal ? (
          <span id="goal-error" className="text-[12px] font-medium tracking-normal text-gold">
            {state.fieldErrors.goal}
          </span>
        ) : null}
      </label>

      {state.fieldErrors?.form ? (
        <p className="text-sm text-gold" role="alert">
          {state.fieldErrors.form}
        </p>
      ) : null}

      <Button
        type="submit"
        variant="gold"
        slant={false}
        disabled={pending}
        className="mt-auto min-h-14 w-full text-[14px] tracking-[0.2em]"
      >
        {pending ? "SENDING…" : "SEND APPLICATION"}
      </Button>
    </form>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  error?: string;
};

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  placeholder,
  error,
}: FieldProps) {
  const errorId = `${name}-error`;

  return (
    <label className="flex flex-col gap-2 text-xs font-semibold tracking-[0.18em] text-muted">
      {label}
      <input
        type={type}
        name={name}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className="min-h-[50px] border border-white/16 bg-bg px-4 font-sans text-[15px] tracking-normal text-ink placeholder:text-[#7D776C]"
      />
      {error ? (
        <span id={errorId} className="text-[12px] font-medium tracking-normal text-gold">
          {error}
        </span>
      ) : null}
    </label>
  );
}
