"use client";
import Link from "next/link";
import type { Block } from "@/lib/blocks";
import { ProductGrid, ProductRail } from "./product";
import { useApp } from "./providers";

const tones = {
  green: "bg-[radial-gradient(ellipse_at_78%_38%,rgba(80,211,154,0.28),transparent_35%),linear-gradient(125deg,#07372d_0%,#0b5946_58%,#117b59_100%)]",
  yellow: "bg-[radial-gradient(ellipse_at_78%_38%,rgba(255,255,255,0.24),transparent_35%),linear-gradient(125deg,#713d0a_0%,#c77a13_58%,#e9a926_100%)]",
  blue: "bg-[radial-gradient(ellipse_at_78%_38%,rgba(125,211,252,0.28),transparent_35%),linear-gradient(125deg,#082d50_0%,#075985_58%,#0284c7_100%)]",
} as const;

export function BlockRenderer({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-10 pb-8 sm:space-y-14">
      {blocks.map((b) => {
        switch (b.type) {
          case "hero_banner":
            return (
              <section key={b.id} className={`relative isolate min-h-[330px] overflow-hidden rounded-[2rem] ${tones[b.data.tone]} px-6 py-9 text-white shadow-[0_24px_70px_-35px_rgba(4,67,48,0.7)] sm:min-h-[380px] sm:px-12 sm:py-12`}>
                <div aria-hidden className="pointer-events-none absolute -right-14 -top-32 -z-10 h-96 w-96 rounded-full border border-white/10 sm:right-[22%] sm:top-[-18rem] sm:h-[34rem] sm:w-[34rem]" />
                <div aria-hidden className="pointer-events-none absolute -right-3 top-1/2 -z-10 h-64 w-64 -translate-y-1/2 rounded-full border border-white/10 sm:right-[16%] sm:h-80 sm:w-80" />
                <div className="relative z-10 max-w-xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-50 backdrop-blur sm:text-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime-300 shadow-[0_0_12px_rgba(190,242,100,0.9)]" />
                    Tezly express · Hyderabad
                  </span>
                  <h1 className="mt-5 max-w-lg text-[2.4rem] font-black leading-[1.03] tracking-[-0.055em] sm:mt-6 sm:text-6xl">{b.data.title}</h1>
                  <p className="mt-4 max-w-md text-sm leading-6 text-emerald-50/80 sm:text-base sm:leading-7">{b.data.subtitle}</p>
                  {b.data.cta && (
                    <Link href={b.data.cta.href} className="group mt-7 inline-flex items-center gap-3 rounded-xl bg-lime-300 px-5 py-3.5 text-sm font-bold text-emerald-950 shadow-lg shadow-emerald-950/15 transition hover:-translate-y-0.5 hover:bg-lime-200">
                      {b.data.cta.label}
                      <span aria-hidden className="text-lg transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  )}
                  <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-medium text-white/75 sm:text-xs">
                    <span>✦ Fresh picks, every day</span>
                    <span>✦ No minimum order</span>
                  </div>
                </div>
                <div aria-hidden className="pointer-events-none absolute bottom-5 right-5 hidden h-[19rem] w-[19rem] items-center justify-center lg:right-14 lg:flex">
                  <div className="absolute inset-4 rounded-full border border-white/10" />
                  <div className="absolute inset-10 rounded-full border border-dashed border-white/15" />
                  <div className="absolute right-8 top-7 rounded-2xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold shadow-xl backdrop-blur-md">
                    <span className="mr-1.5 text-lime-300">✦</span>Fresh, not rushed
                  </div>
                  <div className="relative flex h-48 w-48 rotate-[-7deg] items-center justify-center rounded-[2.5rem] border border-white/70 bg-white p-5 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.45)]">
                    <div className="absolute inset-3 rounded-[1.8rem] bg-[radial-gradient(circle_at_50%_25%,#fff_0%,#eff9ef_75%)]" />
                    <span className="relative -rotate-6 text-[5.5rem] drop-shadow-[0_10px_12px_rgba(0,0,0,0.14)]">🛍️</span>
                    <span className="absolute -bottom-3 -right-3 flex h-14 w-14 rotate-[10deg] items-center justify-center rounded-2xl bg-lime-300 text-3xl shadow-lg">🥑</span>
                  </div>
                  <div className="absolute bottom-8 left-2 flex -rotate-6 items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-3 py-2.5 text-xs font-semibold shadow-xl backdrop-blur-md">
                    <span className="text-2xl">🍓</span><span>Good stuff,<br />right on time.</span>
                  </div>
                </div>
                <div aria-hidden className="absolute -bottom-24 right-[-4rem] h-56 w-56 rounded-full bg-lime-300/10 blur-3xl sm:hidden" />
              </section>
            );
          case "ai_promo":
            return <AiPromo key={b.id} title={b.data.title} examples={b.data.examples} />;
          case "category_grid":
            return (
              <section key={b.id}>
                <SectionHeading eyebrow="A little bit of everything" title={b.data.title} />
                <div className="mt-4 grid grid-cols-3 gap-3 sm:mt-5 sm:grid-cols-4 sm:gap-4 md:grid-cols-6 lg:grid-cols-8">
                  {b.data.items.map((c, i) => (
                    <Link key={c.href} href={c.href} className={`group flex min-h-28 flex-col items-center justify-center gap-2 rounded-2xl border border-black/[0.035] p-3 text-center shadow-[0_2px_8px_rgba(20,40,30,0.03)] transition duration-200 hover:-translate-y-1 hover:shadow-md ${categoryTones[i % categoryTones.length]}`}>
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/75 text-3xl shadow-sm transition-transform group-hover:rotate-[-5deg] group-hover:scale-110">{c.emoji}</span>
                      <span className="max-w-28 text-[11px] font-semibold leading-4 text-zinc-700 sm:text-xs">{c.name}</span>
                    </Link>
                  ))}
                </div>
              </section>
            );
          case "product_rail":
            return (
              <section key={b.id}>
                <div className="mb-4 flex items-end justify-between gap-3 sm:mb-5">
                  <SectionHeading eyebrow="Picked for your kitchen" title={b.data.title} />
                  {b.data.seeAllHref && (
                    <Link href={b.data.seeAllHref} className="mb-1 inline-flex shrink-0 items-center gap-1 rounded-full border border-zinc-200 bg-white px-3.5 py-2 text-xs font-bold text-brand-700 transition hover:border-brand-700 hover:bg-brand-50">
                      See all <span aria-hidden>→</span>
                    </Link>
                  )}
                </div>
                <ProductRail products={b.data.products} />
              </section>
            );
          case "product_grid":
            return (
              <section key={b.id}>
                {b.data.title && <SectionHeading eyebrow="Picked for your kitchen" title={b.data.title} />}
                <ProductGrid products={b.data.products} />
              </section>
            );
          case "notice":
            return (
              <p key={b.id} className={`rounded-lg p-3 text-sm ${b.data.tone === "warning" ? "bg-amber-50 text-amber-900" : "bg-sky-50 text-sky-900"}`}>
                {b.data.text}
              </p>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

const categoryTones = [
  "bg-[#f0f8e9]",
  "bg-[#fff3e8]",
  "bg-[#eef5ff]",
  "bg-[#f9eff5]",
  "bg-[#f4f0ff]",
  "bg-[#eaf7f4]",
  "bg-[#fff6dc]",
  "bg-[#eff3f5]",
] as const;

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="min-w-0">
      <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-brand-700/70 sm:text-[10px]">{eyebrow}</p>
      <h2 className="text-xl font-extrabold tracking-tight text-zinc-900 sm:text-2xl">{title}</h2>
    </div>
  );
}

function AiPromo({ title, examples }: { title: string; examples: string[] }) {
  const { openPanel } = useApp();
  return (
    <section className="relative isolate flex flex-col gap-5 overflow-hidden rounded-[1.75rem] border border-violet-200/70 bg-[linear-gradient(115deg,#f8f3ff_0%,#f3edff_54%,#ece7ff_100%)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
      <div aria-hidden className="absolute -right-10 -top-20 -z-10 h-56 w-56 rounded-full bg-violet-300/25 blur-3xl" />
      <div className="min-w-0">
        <p className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-violet-700 shadow-sm">✦ Your smart shopping sidekick</p>
        <h2 className="text-lg font-extrabold tracking-tight text-zinc-900 sm:text-xl">{title}</h2>
        <p className="mt-1.5 max-w-2xl text-sm leading-6 text-zinc-600">Try: {examples.map((e) => `“${e}”`).join(" · ")}</p>
      </div>
      <button onClick={() => openPanel("chat")} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 py-3 font-bold text-white shadow-lg shadow-violet-900/15 transition hover:-translate-y-0.5 hover:bg-violet-800">
        Ask Tezly <span aria-hidden>↗</span>
      </button>
    </section>
  );
}
