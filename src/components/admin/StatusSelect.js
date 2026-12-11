"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LEAD_STATUSES } from "@/lib/leadSchema";

// Each status gets its own quiet tone so the list scans at a glance
const tones = {
  new: "bg-lime text-forest-deep",
  contacted: "bg-[#e6eef9] text-[#24426b]",
  qualified: "bg-forest text-white",
  converted: "bg-forest-deep text-lime",
  "not-relevant": "bg-ground text-carbon-3",
};
const chevron = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 6'%3E%3Cpath d='m1 1 4 4 4-4' fill='none' stroke='%23646d68' stroke-width='1.6' stroke-linecap='round'/%3E%3C/svg%3E")`;

const labels = { new: "New", contacted: "Contacted", qualified: "Qualified", converted: "Converted", "not-relevant": "Not relevant" };

export default function StatusSelect({ id, status }) {
  const router = useRouter();
  const [value, setValue] = useState(status);
  const [error, setError] = useState(false);
  const [pending, startTransition] = useTransition();

  async function onChange(e) {
    const next = e.target.value;
    const prev = value;
    setValue(next);
    setError(false);
    const res = await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    if (!res.ok) {
      setValue(prev);
      setError(true);
      return;
    }
    startTransition(() => router.refresh());
  }

  return (
    <div>
      <select value={value} onChange={onChange} disabled={pending} aria-label="Lead status"
        className={`cursor-pointer appearance-none rounded-full border-0 bg-no-repeat py-1.5 pl-3 pr-8 text-[0.8125rem] font-semibold outline-none transition-[box-shadow,opacity] focus-visible:shadow-[0_0_0_3px_rgb(197_242_29/0.55)] disabled:opacity-60 ${tones[value] ?? tones.new}`}
        style={{ backgroundImage: chevron, backgroundPosition: "right 0.7rem center", backgroundSize: "10px" }}>
        {LEAD_STATUSES.map((s) => <option key={s} value={s}>{labels[s]}</option>)}
      </select>
      {error && <p className="mt-1 text-xs text-danger">Couldn’t save. Try again.</p>}
    </div>
  );
}
