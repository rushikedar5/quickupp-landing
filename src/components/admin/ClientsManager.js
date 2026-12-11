"use client";

/* eslint-disable @next/next/no-img-element -- logos come from our own API with cache-busting query strings */
import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import {
  addClient,
  deleteClient,
  importStarterClients,
  moveClient,
  setClientVisible,
  updateClient,
} from "@/app/admin/clients/actions";
import { Button } from "@/components/ui/Button";

const field =
  "w-full rounded-xl border border-transparent bg-ground px-3.5 py-2.5 text-[0.9375rem] outline-none transition-[border-color,box-shadow,background-color] hover:border-carbon/15 focus:border-forest focus:bg-white focus:shadow-[0_0_0_3px_rgb(197_242_29/0.45)]";
const ACCEPT = "image/png,image/jpeg,image/webp,image/svg+xml";

function Notice({ state }) {
  if (!state?.message) return null;
  return (
    <p role={state.ok ? "status" : "alert"} className={`text-[0.8125rem] font-medium ${state.ok ? "text-forest" : "text-danger"}`}>
      {state.message}
    </p>
  );
}

// Logo picker with a live preview; the file goes to the server action through the form.
function LogoPicker({ id, current, onPicked }) {
  const [preview, setPreview] = useState(null);
  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);
  const src = preview || current;
  return (
    <label htmlFor={id} className="group flex cursor-pointer items-center gap-3">
      <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl border border-dashed border-carbon/20 bg-white p-2 transition-colors group-hover:border-forest">
        {src ? <img src={src} alt="" className="max-h-full max-w-full object-contain" /> : <span className="text-[0.6875rem] text-carbon-3">Logo</span>}
      </span>
      <span className="text-[0.8125rem] leading-snug text-carbon-2">
        <span className="font-semibold text-forest underline decoration-forest/30 underline-offset-4 group-hover:decoration-forest">
          {current ? "Replace logo" : "Choose logo"}
        </span>
        {!current && (
          <>
            <br />
            PNG, SVG, JPG or WebP, under 512 KB
          </>
        )}
      </span>
      <input
        id={id}
        name="logo"
        type="file"
        accept={ACCEPT}
        className="sr-only"
        onChange={(e) => {
          const f = e.target.files?.[0];
          setPreview(f ? URL.createObjectURL(f) : null);
          onPicked?.(Boolean(f));
        }}
      />
    </label>
  );
}

function AddClient() {
  const formRef = useRef(null);
  const [key, setKey] = useState(0);
  const [state, action, pending] = useActionState(async (prev, fd) => {
    const res = await addClient(prev, fd);
    if (res?.ok) {
      formRef.current?.reset();
      setKey((k) => k + 1); // clears the preview
    }
    return res;
  }, null);
  return (
    <form ref={formRef} action={action} className="rounded-[22px] rounded-tr-[48px] bg-white p-6 sm:p-7">
      <h2 className="text-[1.125rem] font-bold tracking-[-0.02em]">Add a client</h2>
      <div className="mt-5 grid gap-5 md:grid-cols-[minmax(0,1fr)_auto_auto] md:items-end">
        <div>
          <label htmlFor="new-name" className="mb-1 block text-[0.8125rem] font-semibold text-carbon-2">
            Client name
          </label>
          <input id="new-name" name="name" required maxLength={80} placeholder="e.g. Sahyadri Hospital" className={field} />
        </div>
        <LogoPicker key={key} id="new-logo" />
        <Button type="submit" disabled={pending} className="py-3!">
          {pending ? "Adding…" : "Add client"}
        </Button>
      </div>
      <div className="mt-3 min-h-5">
        <Notice state={state} />
      </div>
    </form>
  );
}

function IconButton({ label, onClick, disabled, children, tone = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`grid size-9 place-items-center rounded-full text-carbon-2 transition-colors hover:bg-ground hover:text-carbon disabled:pointer-events-none disabled:opacity-30 ${tone}`}
    >
      {children}
    </button>
  );
}

function ClientRow({ c, first, last }) {
  const [dirty, setDirty] = useState(false);
  const [state, action, saving] = useActionState(async (prev, fd) => {
    const res = await updateClient(c.id, prev, fd);
    if (res?.ok) setDirty(false);
    return res;
  }, null);
  const [busy, startTransition] = useTransition();
  const [confirm, setConfirm] = useState(false);
  const run = (fn) => startTransition(async () => void (await fn()));

  return (
    <li className={`rounded-[22px] bg-white p-4 transition-opacity sm:px-5 ${c.visible ? "" : "opacity-60"} ${busy ? "pointer-events-none opacity-50" : ""}`}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <form action={action} onChange={() => setDirty(true)} className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <LogoPicker id={`logo-${c.id}`} current={c.logo} />
          <div className="min-w-0 flex-1">
            {/* Name and Save share one line at every width */}
            <div className="flex items-center gap-2">
              <label htmlFor={`name-${c.id}`} className="sr-only">
                Client name
              </label>
              <input id={`name-${c.id}`} name="name" defaultValue={c.name} required maxLength={80} className={`${field} min-w-0 font-semibold`} />
              <Button type="submit" variant={dirty ? "primary" : "secondary"} disabled={!dirty || saving} arrow={false} className="shrink-0 px-4! py-2.5! text-[0.8125rem]!">
                {saving ? "Saving…" : "Save"}
              </Button>
            </div>
            {state?.message && (
              <div className="mt-1.5">
                <Notice state={state} />
              </div>
            )}
          </div>
        </form>

        <div className="flex items-center gap-1 border-t border-rule pt-3 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
          <label className="mr-2 flex cursor-pointer items-center gap-2 text-[0.8125rem] font-semibold text-carbon-2">
            <input
              type="checkbox"
              checked={c.visible}
              onChange={(e) => run(() => setClientVisible(c.id, e.target.checked))}
              className="peer sr-only"
            />
            <span className="relative h-5 w-9 rounded-full bg-carbon/20 transition-colors after:absolute after:left-0.5 after:top-0.5 after:size-4 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-forest peer-checked:after:translate-x-4 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-forest" />
            {c.visible ? "Shown" : "Hidden"}
          </label>
          <IconButton label="Move up" disabled={first} onClick={() => run(() => moveClient(c.id, "up"))}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </IconButton>
          <IconButton label="Move down" disabled={last} onClick={() => run(() => moveClient(c.id, "down"))}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </IconButton>
          {confirm ? (
            <span className="ml-1 flex items-center gap-1.5 text-[0.8125rem]">
              <button type="button" onClick={() => run(() => deleteClient(c.id))} className="rounded-full bg-danger px-3 py-1.5 font-semibold text-white">
                Delete
              </button>
              <button type="button" onClick={() => setConfirm(false)} className="rounded-full px-3 py-1.5 font-semibold text-carbon-2 hover:bg-ground">
                Cancel
              </button>
            </span>
          ) : (
            <IconButton label={`Delete ${c.name}`} onClick={() => setConfirm(true)} tone="hover:bg-[#fbeeec] hover:text-danger">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 4h11M6.5 4V2.5h3V4M4 4l.7 9.5h6.6L12 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </IconButton>
          )}
        </div>
      </div>
    </li>
  );
}

function ImportStarter() {
  const [state, setState] = useState(null);
  const [pending, startTransition] = useTransition();
  return (
    <div className="flex flex-col items-start gap-2">
      <Button
        type="button"
        variant="secondary"
        arrow={false}
        disabled={pending}
        onClick={() => startTransition(async () => setState(await importStarterClients()))}
        className="py-2.5!"
      >
        {pending ? "Importing…" : "Import the starter logos to edit them"}
      </Button>
      <Notice state={state} />
    </div>
  );
}

export default function ClientsManager({ clients }) {
  const shown = clients.filter((c) => c.visible).length;
  return (
    <div className="grid gap-8">
      <AddClient />

      <section aria-labelledby="list-title">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="list-title" className="text-[1.125rem] font-bold tracking-[-0.02em]">
            On the landing page
          </h2>
          {clients.length > 0 && (
            <p className="tnum text-[0.875rem] text-carbon-3">
              {shown} shown · {clients.length - shown} hidden · use the arrows to set the order
            </p>
          )}
        </div>

        {clients.length === 0 ? (
          <div className="flex flex-col items-start gap-4 rounded-[22px] border border-dashed border-carbon/20 p-8">
            <p className="max-w-xl text-[0.9375rem] leading-relaxed text-carbon-2">
              No clients added yet, so the landing page shows the starter placeholder logos. Add your first client above. As soon as one
              exists, only the clients listed here are shown.
            </p>
            <ImportStarter />
          </div>
        ) : (
          <ol className="grid gap-3">
            {clients.map((c, i) => (
              <ClientRow key={`${c.id}-${c.logo}`} c={c} first={i === 0} last={i === clients.length - 1} />
            ))}
          </ol>
        )}
      </section>

      <aside className="rounded-[22px] bg-forest p-6 text-white">
        <p className="font-bold">Tips for good-looking logos</p>
        <ul className="mt-3 grid gap-1.5 text-[0.875rem] text-forest-ink sm:grid-cols-3 sm:gap-6">
          <li>Use a transparent PNG or SVG, so no white box shows around the logo.</li>
          <li>Crop tight around the logo; it’s shown about 44 px tall.</li>
          <li>Logos show in grey and turn to colour on hover, so any colours work.</li>
        </ul>
      </aside>
    </div>
  );
}
