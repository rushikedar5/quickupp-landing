"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import Icon from "../ui/Icon";
import { Button } from "../ui/Button";
import { leadSchema, CLINIC_TYPES, INTERESTS, BUDGETS, LIMITS, sanitize } from "@/lib/leadSchema";
import { getAttribution, trackLeadConversion } from "@/lib/tracking";
import { company, leadSection } from "@/content/site";

const inputCls =
  "w-full rounded-xl border bg-ground px-3.5 py-2.5 text-base text-carbon placeholder:text-carbon-3/70 outline-none transition-[border-color,box-shadow,background-color] hover:border-carbon/20 focus:border-forest focus:bg-white focus:shadow-[0_0_0_3px_rgb(197_242_29/0.45)] aria-[invalid=true]:border-danger sm:text-[0.9375rem]";

// Native select drawn like the text inputs; the empty "Select…" state reads as a placeholder.
const selectCls = "appearance-none pr-11 has-[option[value='']:checked]:text-carbon-3/70 [&_option]:text-carbon";

// Labelled native dropdown registered with the form, styled like the text inputs.
function SelectField({ id, label, placeholder, options, register, error, className = "" }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-[0.8125rem] font-semibold text-carbon-2">
        {label} <span aria-hidden="true">*</span>
      </label>
      <div className="relative">
        <select
          id={id}
          className={`${inputCls} ${selectCls} ${error ? "border-danger" : "border-transparent"}`}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${id}-error` : undefined}
          aria-required="true"
          {...register}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <Icon name="chevronDown" size={18} strokeWidth={1.6} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-carbon-2" />
      </div>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1 text-[0.8125rem] text-danger">
      {message}
    </p>
  );
}

// Wraps a register() result so each keystroke or paste is cleaned before the form sees it
// (e.g. digits only for phone). The schema still validates on submit and on the server.
function withSanitizer(registration, clean) {
  return {
    ...registration,
    onChange: (e) => {
      const next = clean(e.target.value);
      if (next !== e.target.value) e.target.value = next;
      return registration.onChange(e);
    },
  };
}

function TextField({ id, label, error, register, prefix, ...rest }) {
  const input = (
    <input
      id={id}
      className={`${inputCls} ${prefix ? "pl-12" : ""} ${error ? "border-danger" : "border-transparent"}`}
      aria-invalid={error ? "true" : "false"}
      aria-describedby={error ? `${id}-error` : undefined}
      aria-required="true"
      {...register}
      {...rest}
    />
  );
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-[0.8125rem] font-semibold text-carbon-2">
        {label} <span aria-hidden="true">*</span>
      </label>
      {prefix ? (
        <div className="relative">
          <span aria-hidden="true" className="tnum pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-base text-carbon-2 sm:text-[0.9375rem]">
            {prefix}
          </span>
          {input}
        </div>
      ) : (
        input
      )}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

// Radio buttons styled as chips. A fieldset + legend keeps them accessible to screen readers.
function ChipGroup({ name, legend, options, register, error }) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="mb-2 text-[0.8125rem] font-semibold text-carbon-2">
        {legend} <span aria-hidden="true">*</span>
      </legend>
      {/* Radio options drawn as pills: one choice per group */}
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <label
            key={opt}
            className="tnum cursor-pointer rounded-full border border-carbon/15 px-3.5 py-1.5 text-[0.8125rem] font-medium text-carbon transition-colors hover:border-carbon/40 has-checked:border-forest has-checked:bg-forest has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-forest"
          >
            <input type="radio" value={opt} className="sr-only" {...register(name)} />
            {opt}
          </label>
        ))}
      </div>
      <FieldError id={`${name}-error`} message={error} />
    </fieldset>
  );
}

// One choice, two presentations: chips from the sm breakpoint up, a compact dropdown on phones
// (five stacked chips cost a whole screen of scrolling there). Both drive the same form field:
// the radios are registered, and the dropdown writes into them with setValue.
function ChoiceField({ name, legend, options, register, error, value, onPick }) {
  const selectId = `${name}-select`;
  return (
    <>
      <div className="hidden sm:block">
        <ChipGroup name={name} legend={legend} options={options} register={register} error={error} />
      </div>
      <div className="sm:hidden">
        <label htmlFor={selectId} className="mb-1 block text-[0.8125rem] font-semibold text-carbon-2">
          {legend} <span aria-hidden="true">*</span>
        </label>
        <div className="relative">
          <select
            id={selectId}
            value={value ?? ""}
            onChange={(e) => onPick(name, e.target.value)}
            className={`${inputCls} ${selectCls} ${error ? "border-danger" : "border-transparent"}`}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${selectId}-error` : undefined}
            aria-required="true"
          >
            <option value="" disabled>
              Select one
            </option>
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <Icon name="chevronDown" size={18} strokeWidth={1.6} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-carbon-2" />
        </div>
        <FieldError id={`${selectId}-error`} message={error} />
      </div>
    </>
  );
}

export default function LeadForm() {
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [formError, setFormError] = useState("");
  const successRef = useRef(null);

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(leadSchema),
    mode: "onTouched",
    defaultValues: { fullName: "", phone: "", clinicType: "", city: "", interestedIn: "", website: "" },
  });

  const budget = useWatch({ control, name: "budget" });
  const pick = (name, value) => setValue(name, value, { shouldValidate: true, shouldTouch: true, shouldDirty: true });

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  async function onSubmit(data) {
    setStatus("submitting");
    setFormError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, attribution: getAttribution() }),
      });
      const json = await res.json().catch(() => ({}));

      if (res.ok && json.success) {
        // Count the conversion only after the server confirms the lead is saved
        trackLeadConversion({ leadId: json.leadId, ...data });
        setStatus("success");
        return;
      }
      if (res.status === 422 && json.errors) {
        for (const [field, messages] of Object.entries(json.errors)) {
          setError(field, { message: messages[0] }, { shouldFocus: true });
        }
      }
      setFormError(json.message || "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setFormError(`We couldn't reach our server. Check your connection, or call us on ${company.phone}.`);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="flex flex-col items-start gap-4 outline-none">
        <span className="grid size-14 place-items-center rounded-full bg-lime text-forest-deep">
          <Icon name="check" size={26} strokeWidth={2.4} />
        </span>
        <h3 className="text-[1.75rem] font-semibold leading-tight">Audit request received</h3>
        <p className="leading-relaxed text-carbon-2">
          Thank you. A member of our healthcare growth team will call you within one working day to understand your
          requirements and schedule your free audit.
        </p>
        <p className="text-carbon-2">
          Need to talk sooner? Call{" "}
          <a href={company.phoneHref} className="tnum font-semibold text-forest underline">
            {company.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-labelledby="form-title" className="flex flex-col gap-4 sm:gap-5">
      <div>
        <h3 id="form-title" className="text-[1.25rem] font-bold leading-tight tracking-[-0.02em] md:text-[1.375rem]">
          {leadSection.formTitle}
        </h3>
        <p className="mt-1.5 hidden text-[0.875rem] leading-relaxed text-carbon-3 sm:block">{leadSection.formLead}</p>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-x-3">
        <TextField
          id="fullName"
          label="Full name"
          autoComplete="name"
          placeholder="Dr. Ananya Rao"
          minLength={LIMITS.fullName.min}
          maxLength={LIMITS.fullName.max}
          register={withSanitizer(register("fullName"), sanitize.fullName)}
          error={errors.fullName?.message}
        />
        <TextField
          id="phone"
          label="Mobile number"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="9876543210"
          prefix="+91"
          aria-label="Mobile number, 10 digits, India +91"
          register={withSanitizer(register("phone"), sanitize.phone)}
          error={errors.phone?.message}
        />

        <SelectField
          id="clinicType"
          label="Hospital / clinic type"
          placeholder="Select type"
          options={CLINIC_TYPES}
          register={register("clinicType")}
          error={errors.clinicType?.message}
        />

        <TextField
          id="city"
          label="City / location"
          autoComplete="address-level2"
          placeholder="Pune"
          minLength={LIMITS.city.min}
          maxLength={LIMITS.city.max}
          register={withSanitizer(register("city"), sanitize.city)}
          error={errors.city?.message}
        />

        <SelectField
          id="interestedIn"
          label="Interested in"
          placeholder="Select a service"
          options={INTERESTS}
          register={register("interestedIn")}
          error={errors.interestedIn?.message}
          className="sm:col-span-2"
        />
      </div>

      <ChoiceField name="budget" legend="Monthly marketing budget" options={BUDGETS} register={register} error={errors.budget?.message} value={budget} onPick={pick} />

      {/* Honeypot: hidden from people and screen readers; bots tend to fill every field */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {formError && (
        <p role="alert" className="rounded-xl border border-danger/30 bg-[#fbeeec] px-3.5 py-2.5 text-[0.8125rem] text-danger">
          {formError}
        </p>
      )}

      <Button type="submit" disabled={submitting} className="mt-1 w-full py-3.5!">
        {submitting ? "Sending your request…" : leadSection.submit}
      </Button>

      <p className="-mt-1 text-[0.75rem] leading-relaxed text-carbon-3">
        By submitting, you agree to our{" "}
        <Link href="/privacy-policy" className="underline underline-offset-2">
          Privacy Policy
        </Link>
        . Please don’t include patient names, diagnoses or medical records.
      </p>
    </form>
  );
}
