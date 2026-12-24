"use client";
import { useMemo, useState } from "react";
import { PRESET_LOCATIONS } from "@/lib/config";
import { useApp } from "./providers";
import { Sheet } from "./sheet";

export function LocationPicker() {
  const { panel, openPanel, setLocation, location } = useApp();
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return PRESET_LOCATIONS;
    return PRESET_LOCATIONS.filter(area => area.label.toLowerCase().includes(normalized));
  }, [query]);
  return <Sheet open={panel === "location"} onClose={() => openPanel(null)} title="Choose your Maharashtra area">
    <div className="space-y-4 p-4">
      <p className="text-sm leading-6 text-zinc-600">Search cities and neighborhoods in Maharashtra. This demo selection is saved on this device; real delivery is not connected.</p>
      <label className="relative block">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg text-zinc-500" aria-hidden="true">⌕</span>
        <input autoFocus value={query} onChange={event => setQuery(event.target.value)} placeholder="Search Pune, Mumbai, Nagpur…" aria-label="Search Maharashtra areas" className="h-12 w-full rounded-xl border border-zinc-300 bg-white pl-10 pr-3 text-sm text-zinc-900 outline-none placeholder:text-zinc-500 focus:border-[#ed6a2c] focus:ring-2 focus:ring-[#ed6a2c]/15" />
      </label>
      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{query ? `${results.length} matching areas` : `${results.length} demo areas in Maharashtra`}</p>
      <div className="max-h-[52vh] space-y-2 overflow-y-auto pr-1">
        {results.map(area => <button key={area.label} onClick={() => { void setLocation({ ...area }); setQuery(""); }} className={`flex w-full items-center rounded-xl border p-3.5 text-left font-semibold transition ${location?.label === area.label ? "border-[#ed6a2c] bg-orange-50 text-[#9a3412]" : "border-zinc-200 bg-white text-zinc-800 hover:border-[#ed6a2c]"}`}><span className="mr-3 text-lg" aria-hidden="true">📍</span><span>{area.label}</span>{location?.label === area.label && <span className="ml-auto text-xs font-bold text-[#c2410c]">SELECTED</span>}</button>)}
        {results.length === 0 && <div className="rounded-xl bg-zinc-50 p-6 text-center"><p className="font-semibold text-zinc-800">No Maharashtra areas found</p><p className="mt-1 text-sm text-zinc-600">Try a city such as Pune, Mumbai, Nashik, or Nagpur.</p></div>}
      </div>
    </div>
  </Sheet>;
}
