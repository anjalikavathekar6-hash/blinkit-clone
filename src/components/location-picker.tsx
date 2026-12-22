"use client";
import { useApp } from "./providers";
import { Sheet } from "./sheet";
import { PRESET_LOCATIONS } from "@/lib/config";
export function LocationPicker() {
  const { panel, openPanel, setLocation, location } = useApp();
  return <Sheet open={panel === "location"} onClose={() => openPanel(null)} title="Choose your area">
    <div className="space-y-4 p-4">
      <p className="text-sm leading-6 text-zinc-600">Pick a demo area. Your choice is saved on this device; real delivery is not connected.</p>
      <div className="grid grid-cols-2 gap-3">{PRESET_LOCATIONS.map(area => <button key={area.label} onClick={() => void setLocation({ ...area })} className={`rounded-xl border p-4 text-left font-semibold transition ${location?.label === area.label ? "border-[#ed6a2c] bg-orange-50 text-[#9a3412]" : "border-zinc-200 bg-white text-zinc-800 hover:border-[#ed6a2c]"}`}><span className="mr-2">📍</span>{area.label}</button>)}</div>
    </div>
  </Sheet>;
}
