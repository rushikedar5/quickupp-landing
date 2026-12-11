"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CrmRetryButton({ id }) {
  const router = useRouter();
  const [state, setState] = useState("idle");

  async function retry() {
    setState("working");
    const res = await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resyncCrm: true }),
    });
    const json = await res.json().catch(() => ({}));
    setState(json.crm?.synced ? "idle" : "failed");
    router.refresh();
  }

  return (
    <button type="button" onClick={retry} disabled={state === "working"} className="text-[0.75rem] font-semibold text-forest underline decoration-forest/30 underline-offset-2 hover:decoration-forest disabled:opacity-60">
      {state === "working" ? "Retrying…" : state === "failed" ? "Failed, retry" : "Retry sync"}
    </button>
  );
}
