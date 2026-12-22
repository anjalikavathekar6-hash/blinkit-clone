"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/providers";

const products = [
  { id: 101, name: "Alphonso mangoes", brand: "Ratnagiri select", unit: "2 pcs · 300 g", price: 149, old: 199, emoji: "🥭", cat: "Fresh picks", color: "#fff0dc", badge: "JUST IN" },
  { id: 102, name: "Farm fresh strawberries", brand: "Berry good", unit: "1 pack · 200 g", price: 119, old: 149, emoji: "🍓", cat: "Fresh picks", color: "#ffe7e3", badge: "20% OFF" },
  { id: 103, name: "Creamy Greek yogurt", brand: "Epigamia", unit: "Plain · 90 g", price: 45, old: 55, emoji: "🥛", cat: "Dairy & breakfast", color: "#e7f2ff", badge: "BESTSELLER" },
  { id: 104, name: "Avocado, ripe & ready", brand: "Nature's Basket", unit: "1 pc · 180 g", price: 89, old: 119, emoji: "🥑", cat: "Fresh picks", color: "#e7f1df", badge: "FRESH TODAY" },
  { id: 105, name: "Belgian chocolate bites", brand: "The Whole Truth", unit: "6 pieces · 90 g", price: 99, old: 125, emoji: "🍫", cat: "Snacks & treats", color: "#f2e6dd", badge: "TRENDING" },
  { id: 106, name: "Sourdough sandwich loaf", brand: "The Bread Co.", unit: "400 g", price: 129, old: 149, emoji: "🍞", cat: "Dairy & breakfast", color: "#f8ebd9", badge: "BAKED TODAY" },
  { id: 107, name: "Pink dragon fruit", brand: "Farm to Home", unit: "1 pc · 250 g", price: 79, old: 99, emoji: "🐉", cat: "Fresh picks", color: "#f5e5f0", badge: "RARE FIND" },
  { id: 108, name: "Sea salt kettle chips", brand: "Beyond Snack", unit: "90 g", price: 59, old: 70, emoji: "🥔", cat: "Snacks & treats", color: "#f8edcf", badge: "NEW DROP" },
  { id: 109, name: "Cold brew coffee", brand: "Sleepy Owl", unit: "Original · 200 ml", price: 99, old: 120, emoji: "☕", cat: "Drinks", color: "#ebe5dd", badge: "CHILL PICK" },
  { id: 110, name: "Tender coconut water", brand: "Raw Pressery", unit: "1 L", price: 149, old: 175, emoji: "🥥", cat: "Drinks", color: "#e4f3e9", badge: "NO ADDED SUGAR" },
  { id: 111, name: "Baby spinach leaves", brand: "Daily Harvest", unit: "100 g", price: 35, old: 45, emoji: "🥬", cat: "Fresh picks", color: "#e4f0df", badge: "PICKED TODAY" },
  { id: 112, name: "Pistachio croissant", brand: "Butter Theory", unit: "1 piece", price: 89, old: 110, emoji: "🥐", cat: "Snacks & treats", color: "#f4eadc", badge: "SMALL BATCH" },
];
const categories = ["Everything", "Fresh picks", "Dairy & breakfast", "Snacks & treats", "Drinks"];

function ProductCard({ p, add }: { p: typeof products[number]; add: (id: number) => void }) {
  return <article className="stream-card">
    <Link href={`/s?q=${encodeURIComponent(p.name)}`} className="product-art" style={{ background: p.color }}>
      <span className="product-badge">{p.badge}</span><span className="product-emoji">{p.emoji}</span>
      <span className="art-orbit" aria-hidden="true" />
    </Link>
    <div className="product-copy"><p className="product-brand">{p.brand}</p><Link href={`/s?q=${encodeURIComponent(p.name)}`} className="product-title">{p.name}</Link><p className="product-unit">{p.unit}</p>
      <div className="product-buy"><span className="product-price">₹{p.price}<del>₹{p.old}</del></span><button onClick={() => add(p.id)} className="add-button">ADD <span>＋</span></button></div>
    </div>
  </article>;
}

export default function Home() {
  const [category, setCategory] = useState("Everything");
  const [query, setQuery] = useState("");
  const { setQty, qtyOf } = useCart();
  const shown = useMemo(() => products.filter(p => (category === "Everything" || p.cat === category) && `${p.name} ${p.brand} ${p.cat}`.toLowerCase().includes(query.toLowerCase())), [category, query]);
  const add = (id: number) => { const p = products.find(x => x.id === id)!; setQty({ variantId: id, name: p.name, price: p.price, emoji: p.emoji, unit: p.unit }, qtyOf(id) + 1); };
  return <div className="market-page">
    <section className="editorial-hero"><div className="hero-topline"><span><i /> THE EVERYDAY EDIT · ISSUE 01</span><span>FRESH FINDS, ZERO FUSS</span></div><div className="hero-main"><div className="hero-copy"><p className="hero-kicker">A LITTLE MARKET MAGIC</p><h1>Good things.<br/><em>Right this minute.</em></h1><p className="hero-sub">Your next favourite snack, the ripest fruit, that one thing you forgot. It’s all right here.</p><a className="hero-cta" href="#the-drop">Meet today’s picks <span>↘</span></a></div><div className="hero-collage" aria-label="Illustrated fresh groceries"><div className="collage-note">TODAY’S<br/>GOOD STUFF <b>✳</b></div><div className="fruit fruit-mango">🥭</div><div className="fruit fruit-berry">🍓</div><div className="fruit fruit-avocado">🥑</div><div className="collage-sticker">picked<br/>for you</div><span className="collage-spark">✳</span></div></div><div className="hero-bottom"><span>GOOD FOOD, GOOD MOOD.</span><span>● &nbsp; YOUR NEIGHBOURHOOD, ON REPEAT</span></div></section>
    <div className="market-strip"><span>✳ &nbsp; LITTLE TREATS, BIG JOY</span><span>FRESH PICKS ALL DAY &nbsp; ✳</span><span>THE GOOD STUFF IS CLOSE &nbsp; ↗</span></div>
    <section className="drop-section" id="the-drop"><div className="drop-heading"><div><p className="section-overline">THE NEIGHBOURHOOD DROP &nbsp; / &nbsp; 01—12</p><h2>Aisle after <i>smile.</i></h2><p className="section-sub">A handpicked little scroll through the good stuff.</p></div><label className="stream-search"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Find your thing…" /></label></div>
      <div className="category-tabs">{categories.map((c, i) => <button key={c} onClick={() => setCategory(c)} className={category === c ? "active" : ""}><span>{["✳", "🥬", "🥛", "🍪", "🥤"][i]}</span>{c}</button>)}</div>
      <div className="stream-intro"><span>{category === "Everything" ? "FRESH ON THE SHELF" : category.toUpperCase()}</span><span>{shown.length} GOOD FINDS &nbsp; · &nbsp; SCROLL TO EXPLORE</span></div>
      {shown.length ? <div className="product-stream">{shown.map(p => <ProductCard key={p.id} p={p} add={add} />)}</div> : <div className="empty-stream"><span>🛒</span><h3>Nothing on this shelf yet.</h3><button onClick={() => { setQuery(""); setCategory("Everything"); }}>See all the good stuff ↗</button></div>}
    </section><footer className="market-footer"><span>TEZLY<span className="footer-dot">.</span></span><span>Good stuff, just around the corner. <b>✳</b></span><span>MADE FOR YOUR NEIGHBOURHOOD · PUNE</span></footer>
  </div>;
}
