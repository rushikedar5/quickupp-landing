"use client";

import { useEffect, useId, useMemo, useState, useTransition } from "react";
import { resetSection, saveSection } from "@/app/admin/content/actions";
import { Button } from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

// Form for one landing page section, driven by its field definitions in content/editable.js.
// Keeps the edited values in state, sends them to the server action as plain data, and shows
// any validation errors beside the field they belong to.

const inputBase =
  "w-full rounded-xl border bg-ground px-3.5 py-2.5 text-[0.9375rem] leading-relaxed outline-none transition-[border-color,box-shadow,background-color] hover:border-carbon/15 focus:border-forest focus:bg-white focus:shadow-[0_0_0_3px_rgb(197_242_29/0.45)]";

const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

const blankRow = (fields) => Object.fromEntries(fields.map((f) => [f.key, ""]));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function Counter({ value, max }) {
  if (!max) return null;
  const n = value.length;
  return (
    <span className={`tnum text-[0.6875rem] ${n > max ? "font-semibold text-danger" : n > max * 0.9 ? "text-carbon-2" : "text-carbon-3"}`}>
      {n}/{max}
    </span>
  );
}

// A single text or paragraph input with its label, hint, character count and error.
function TextField({ field, value, onChange, error, label = field.label, compact = false }) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errId = `${id}-err`;
  const multi = field.type === "textarea";
  const props = {
    id,
    value,
    onChange: (e) => onChange(e.target.value),
    "aria-invalid": error ? "true" : "false",
    "aria-describedby": [field.hint && hintId, error && errId].filter(Boolean).join(" ") || undefined,
    className: `${inputBase} ${error ? "border-danger" : "border-transparent"}`,
  };
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className={`block font-semibold text-carbon-2 ${compact ? "text-[0.75rem]" : "text-[0.8125rem]"}`}>
          {label}
          {field.optional && <span className="ml-1 font-normal text-carbon-3">(optional)</span>}
        </label>
        <Counter value={value} max={field.max} />
      </div>
      {multi ? <textarea rows={Math.min(4, Math.max(2, Math.ceil((field.max ?? 120) / 100)))} {...props} /> : <input type="text" {...props} />}
      {field.hint && (
        <p id={hintId} className="mt-1 text-[0.75rem] text-carbon-3">
          {field.hint}
        </p>
      )}
      {error && (
        <p id={errId} className="mt-1 text-[0.75rem] font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

function RowTools({ index, count, canRemove, onMove, onRemove, label }) {
  const btn =
    "grid size-8 place-items-center rounded-full text-carbon-2 transition-colors hover:bg-ground hover:text-carbon disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-forest";
  return (
    <span className="flex items-center gap-0.5">
      <button type="button" className={btn} disabled={index === 0} onClick={() => onMove(index, -1)} aria-label={`Move ${label} up`} title="Move up">
        <Icon name="arrowUp" size={15} strokeWidth={1.8} />
      </button>
      <button type="button" className={btn} disabled={index === count - 1} onClick={() => onMove(index, 1)} aria-label={`Move ${label} down`} title="Move down">
        <Icon name="arrowDown" size={15} strokeWidth={1.8} />
      </button>
      {canRemove && (
        <button type="button" className={`${btn} hover:bg-[#fbeeec] hover:text-danger`} onClick={() => onRemove(index)} aria-label={`Remove ${label}`} title="Remove">
          <Icon name="trash" size={15} strokeWidth={1.7} />
        </button>
      )}
    </span>
  );
}

// Lists of lines (`list`) and lists of records (`items`), with add, remove and reorder.
function RepeatField({ field, value, onChange, errors, defaultsCount }) {
  const fixed = field.fixed;
  const min = fixed ? defaultsCount : field.min ?? 1;
  const max = fixed ? defaultsCount : field.maxItems ?? 20;
  const isList = field.type === "list";
  const unit = field.itemLabel ?? (isList ? "Line" : "Item");

  const move = (i, d) => {
    const next = [...value];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange(next);
  };
  const remove = (i) => onChange(value.filter((_, n) => n !== i));
  const add = () => onChange([...value, isList ? "" : blankRow(field.fields)]);
  const setRow = (i, row) => onChange(value.map((r, n) => (n === i ? row : r)));

  return (
    <fieldset>
      <legend className="mb-1 flex w-full items-baseline justify-between gap-3 text-[0.8125rem] font-semibold text-carbon-2">
        {field.label}
        <span className="tnum text-[0.6875rem] font-normal text-carbon-3">
          {fixed ? `${max} ${max === 1 ? unit.toLowerCase() : "items"}, fixed by the layout` : `${value.length} of up to ${max}`}
        </span>
      </legend>
      {field.hint && <p className="mb-2 text-[0.75rem] text-carbon-3">{field.hint}</p>}
      {errors[field.key] && <p className="mb-2 text-[0.75rem] font-medium text-danger">{errors[field.key]}</p>}

      <ol className="grid gap-2.5">
        {value.map((row, i) => (
          <li key={i} className={isList ? "flex items-start gap-1 sm:gap-2" : "rounded-2xl border border-rule p-3 sm:p-4"}>
            {isList ? (
              <>
                <div className="min-w-0 flex-1">
                  <TextField
                    field={{ ...field, type: "text", hint: undefined }}
                    label={`${unit} ${i + 1}`}
                    compact
                    value={row}
                    onChange={(v) => setRow(i, v)}
                    error={errors[`${field.key}.${i}`]}
                  />
                </div>
                <span className="pt-6">
                  <RowTools index={i} count={value.length} canRemove={!fixed && value.length > min} onMove={move} onRemove={remove} label={`${unit} ${i + 1}`} />
                </span>
              </>
            ) : (
              <>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="tnum text-[0.75rem] font-bold text-carbon-3">
                    {unit} {i + 1}
                  </span>
                  <RowTools index={i} count={value.length} canRemove={!fixed && value.length > min} onMove={move} onRemove={remove} label={`${unit} ${i + 1}`} />
                </div>
                <div className="grid gap-3">
                  {field.fields.map((sf) => (
                    <TextField
                      key={sf.key}
                      field={sf}
                      compact
                      value={row[sf.key] ?? ""}
                      onChange={(v) => setRow(i, { ...row, [sf.key]: v })}
                      error={errors[`${field.key}.${i}.${sf.key}`]}
                    />
                  ))}
                </div>
              </>
            )}
          </li>
        ))}
      </ol>

      {!fixed && value.length < max && (
        <button
          type="button"
          onClick={add}
          className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-dashed border-carbon/25 px-4 py-2 text-[0.8125rem] font-semibold text-carbon-2 transition-colors hover:border-forest hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          <Icon name="plus" size={14} strokeWidth={2} /> Add {unit.toLowerCase()}
        </button>
      )}
    </fieldset>
  );
}

export default function ContentEditor({ sectionKey, fields, initial }) {
  const [saved, setSaved] = useState(initial.values);
  const [values, setValues] = useState(initial.values);
  const [edited, setEdited] = useState(initial.edited);
  const [updatedAt, setUpdatedAt] = useState(initial.updatedAt);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [pending, startTransition] = useTransition();

  const dirty = useMemo(() => !same(values, saved), [values, saved]);
  const differsFromOriginal = !same(values, initial.defaults);

  // Warn before leaving with unsaved changes
  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const set = (key, v) => {
    setValues((prev) => ({ ...prev, [key]: v }));
    setNotice(null);
  };

  const save = (e) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await saveSection(sectionKey, values);
      setErrors(res.errors ?? {});
      setNotice({ ok: res.ok, message: res.message });
      if (res.ok) {
        setSaved(values);
        setEdited(true);
        setUpdatedAt(res.savedAt);
      }
    });
  };

  const reset = () => {
    startTransition(async () => {
      const res = await resetSection(sectionKey);
      setConfirmReset(false);
      setNotice({ ok: res.ok, message: res.message });
      if (res.ok) {
        setValues(initial.defaults);
        setSaved(initial.defaults);
        setErrors({});
        setEdited(false);
        setUpdatedAt(null);
      }
    });
  };

  return (
    <form onSubmit={save} noValidate>
      <div className="grid gap-6 rounded-[22px] bg-white p-4 sm:p-7">
        {fields.map((f) =>
          f.type === "list" || f.type === "items" ? (
            <RepeatField
              key={f.key}
              field={f}
              value={values[f.key] ?? []}
              onChange={(v) => set(f.key, v)}
              errors={errors}
              defaultsCount={initial.defaults[f.key]?.length ?? 0}
            />
          ) : (
            <TextField key={f.key} field={f} value={values[f.key] ?? ""} onChange={(v) => set(f.key, v)} error={errors[f.key]} />
          )
        )}
      </div>

      {/* Save bar: stays in view while editing long sections */}
      <div className="sticky bottom-0 z-10 -mx-5 mt-6 border-t border-carbon/8 bg-ground/95 px-5 py-4 backdrop-blur-sm sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <Button type="submit" variant={dirty ? "primary" : "secondary"} disabled={!dirty || pending} arrow={false} className="py-3! disabled:opacity-100 disabled:text-carbon-3">
            {pending ? "Saving…" : dirty ? "Save changes" : "Saved"}
          </Button>
          {dirty && !pending && (
            <button type="button" onClick={() => { setValues(saved); setErrors({}); setNotice(null); }} className="text-[0.875rem] font-semibold text-carbon-2 underline decoration-carbon/30 underline-offset-4 hover:text-carbon">
              Discard changes
            </button>
          )}
          <p
            role={notice ? (notice.ok ? "status" : "alert") : undefined}
            className={`min-w-0 flex-1 text-[0.8125rem] ${notice ? (notice.ok ? "font-medium text-forest" : "font-medium text-danger") : "text-carbon-3"}`}
          >
            {notice?.message ??
              (dirty ? "You have unsaved changes." : edited && updatedAt ? `Last saved ${dateFmt.format(new Date(updatedAt))}.` : "Showing the original text.")}
          </p>
          {(edited || differsFromOriginal) &&
            (confirmReset ? (
              <span className="flex items-center gap-2 text-[0.8125rem]">
                <span className="text-carbon-2">Go back to the original text?</span>
                <button type="button" onClick={reset} disabled={pending} className="rounded-full bg-danger px-3 py-1.5 font-semibold text-white">
                  Reset
                </button>
                <button type="button" onClick={() => setConfirmReset(false)} className="rounded-full px-3 py-1.5 font-semibold text-carbon-2 hover:bg-white">
                  Cancel
                </button>
              </span>
            ) : (
              <button type="button" onClick={() => setConfirmReset(true)} className="text-[0.8125rem] font-semibold text-carbon-3 hover:text-danger">
                Reset to original
              </button>
            ))}
          <a href="/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[0.8125rem] font-semibold text-forest hover:underline">
            View website <Icon name="arrowRight" size={14} className="-rotate-45" />
          </a>
        </div>
      </div>
    </form>
  );
}
