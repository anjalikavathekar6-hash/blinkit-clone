"use client";
import Link from "next/link";
import type { ProductCard as Card } from "@/lib/types";
import { rupees, useCart } from "./providers";

export function AddButton({ card, size = "md" }: { card: Card; size?: "md" | "lg" }) {
  const { qtyOf, setQty } = useCart();
  const qty = qtyOf(card.variantId);
  const limit = Math.min(card.stock, card.maxPerOrder);
  const base = size === "lg" ? "h-11 min-w-28 text-base" : "h-9 min-w-20 text-sm";

  if (card.stock <= 0) return <span className={`${base} inline-flex items-center justify-center rounded-xl bg-zinc-100 px-2 text-xs font-medium text-zinc-500`}>Out of stock</span>;
  if (qty === 0)
    return (
      <button
        onClick={(e) => {
          e.preventDefault();
          setQty(card, 1);
        }}
        className={`${base} rounded-xl border border-brand/25 bg-brand-50 px-3 font-bold tracking-wide text-brand-700 transition hover:border-brand hover:bg-brand hover:text-white`}
      >
        ADD
      </button>
    );
  return (
    <div className={`${base} inline-flex items-center justify-between rounded-xl bg-brand px-1 font-bold text-white shadow-sm shadow-brand/20`} onClick={(e) => e.preventDefault()}>
      <button aria-label="Remove one" className="h-full px-2 text-lg leading-none" onClick={() => setQty(card, qty - 1)}>
        −
      </button>
      <span aria-live="polite">{qty}</span>
      <button aria-label="Add one" className="h-full px-2 text-lg leading-none disabled:opacity-40" disabled={qty >= limit} onClick={() => setQty(card, qty + 1)}>
        +
      </button>
    </div>
  );
}

export function ProductTile({ card }: { card: Card }) {
  const off = card.mrp > card.price ? Math.round(((card.mrp - card.price) / card.mrp) * 100) : 0;
  return (
    <Link href={`/p/${card.productId}`} className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-3 shadow-[0_3px_12px_rgba(20,40,30,0.035)] transition duration-200 hover:-translate-y-1 hover:border-brand/25 hover:shadow-[0_16px_34px_-18px_rgba(12,75,53,0.24)] sm:p-3.5">
      {off > 0 && <span className="absolute left-2.5 top-2.5 z-10 rounded-lg bg-accent px-2 py-1 text-[9px] font-extrabold tracking-wide text-white shadow-sm">{off}% OFF</span>}
      <div className={`relative mb-3 flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-[radial-gradient(circle_at_50%_32%,#fff_0%,#f0f7f1_78%)] text-5xl transition-transform duration-300 group-hover:scale-[1.02] ${card.stock <= 0 ? "opacity-40 grayscale" : ""}`}>
        <div aria-hidden className="absolute inset-2 rounded-lg border border-white/80" />
        <span className="relative drop-shadow-[0_5px_7px_rgba(30,60,40,0.12)]">{card.emoji}</span>
      </div>
      <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">{card.brand}</p>
      <p className="mt-1 line-clamp-2 min-h-10 text-[13px] font-bold leading-[1.2rem] text-zinc-900">{card.name}</p>
      <p className="mt-1 mb-3 text-[11px] text-zinc-500">{card.unit}</p>
      <div className="mt-auto flex items-end justify-between gap-2 border-t border-zinc-100 pt-2.5">
        <div className="min-w-0">
          <p className="text-sm font-extrabold tracking-tight text-zinc-900">{rupees(card.price)}</p>
          {off > 0 && <p className="text-[10px] text-zinc-400 line-through">{rupees(card.mrp)}</p>}
        </div>
        <AddButton card={card} />
      </div>
    </Link>
  );
}

export function ProductGrid({ products }: { products: Card[] }) {
  if (products.length === 0) return <p className="py-10 text-center text-zinc-500">No products here yet.</p>;
  return (
    <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-5 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {products.map((p) => (
        <ProductTile key={p.variantId} card={p} />
      ))}
    </div>
  );
}

export function ProductRail({ products }: { products: Card[] }) {
  return (
    <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-4 sm:gap-4">
      {products.map((p) => (
        <div key={p.variantId} className="w-[168px] shrink-0 snap-start sm:w-[190px]">
          <ProductTile card={p} />
        </div>
      ))}
    </div>
  );
}
