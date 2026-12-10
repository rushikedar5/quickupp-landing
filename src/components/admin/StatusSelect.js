"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LEAD_STATUSES } from "@/lib/leadSchema";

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
        className="rounded-md border border-line bg-paper px-2 py-1.5 text-sm">
        {LEAD_STATUSES.map((s) => <option key={s} value={s}>{labels[s]}</option>)}
      </select>
      {error && <p className="mt-1 text-xs text-danger">Couldn’t save. Try again.</p>}
    </div>
  );
}
