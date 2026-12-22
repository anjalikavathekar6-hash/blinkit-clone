"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { APP_NAME } from "@/lib/config";
import { rupees, useApp, useCart } from "./providers";

export function Header() {
  const { openPanel, userEmail, location } = useApp();
  const { count, approxTotal } = useCart();
  return <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white shadow-sm">
    <div className="mx-auto flex max-w-7xl items-center gap-3 px-3 py-3 sm:gap-5 sm:px-4">
      <Link href="/" className="flex shrink-0 items-center gap-2 text-lg font-black tracking-tight text-zinc-900 sm:text-2xl">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f5d94e] text-xl text-zinc-900 sm:h-10 sm:w-10">b<span className="text-[#ed6a2c]">.</span></span>
        <span className="whitespace-nowrap">{APP_NAME}</span>
      </Link>
      <button type="button" onClick={() => openPanel("location")} className="flex shrink-0 flex-col rounded-lg border border-zinc-200 px-2 py-1.5 text-left text-[10px] font-bold text-zinc-800 hover:bg-amber-50 sm:min-w-28 sm:px-3"><span className="text-[8px] font-semibold uppercase tracking-wide text-zinc-500">Demo area</span><span className="max-w-20 truncate sm:max-w-none">{location?.label ?? "Choose area"}</span></button>
      <Suspense fallback={<div className="flex-1" />}><SearchBox /></Suspense>
      <Link href={userEmail ? "/account" : "/login"} className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 md:block">{userEmail ? "Account" : "Login"}</Link>
      <button onClick={() => openPanel("cart")} aria-label={`Open cart, ${count} items`} className={`flex h-11 shrink-0 items-center gap-2 rounded-xl px-3 text-sm font-bold text-zinc-900 shadow-sm transition ${count ? "bg-[#f5d94e] hover:bg-[#f0ce25]" : "border border-zinc-300 bg-white hover:bg-zinc-50"}`}>
        <span aria-hidden className="text-base">🛒</span>
        {count ? <span className="flex flex-col leading-tight text-left"><span>{count} item{count === 1 ? "" : "s"}</span><span>{rupees(Math.round(approxTotal))}</span></span> : <span className="whitespace-nowrap">My Cart</span>}
      </button>
    </div>
  </header>;
}

function SearchBox() {
  const router = useRouter();
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const go = (term: string) => { if (term.trim()) router.push(`/s?q=${encodeURIComponent(term.trim())}`); };
  useEffect(() => {
    setQ(params.get("q") ?? "");
  }, [params]);
  return <form className="relative min-w-0 flex-1" onSubmit={e => { e.preventDefault(); go(q); }}>
    <label htmlFor="product-search" className="sr-only">Search products</label>
    <span aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-lg font-bold text-zinc-700">⌕</span>
    <input id="product-search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search products: milk, fruit, snacks" className="h-11 w-full rounded-xl border border-zinc-300 bg-white pl-9 pr-3 text-sm text-zinc-900 outline-none placeholder:text-zinc-600 focus:border-[#d9ae00] focus:ring-2 focus:ring-[#f5d94e]/40 sm:pl-10 sm:pr-4" />
    <button type="submit" className="sr-only">Search</button>
  </form>;
}




