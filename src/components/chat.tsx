"use client";
import { useState } from "react";
import { useApp } from "./providers";
import { Sheet } from "./sheet";
type Turn = { role: "user" | "assistant"; content: string };
const prompts = ["What can I do here?", "Suggest a quick breakfast", "How does the cart work?", "Tell me about this demo"];
function localAnswer(question: string) {
  const q = question.toLowerCase();
  if (/^(hi|hello|hey|namaste)\b/.test(q)) return "Hi! Ask me about products, prices, grocery ideas, or how this demo works.";
  if (/cart|basket/.test(q)) return "Your cart is saved on this device. Tap My Cart in the top bar to view items, change quantities, or clear it.";
  if (/delivery|deliver|location|address/.test(q)) return "This local demo doesn’t connect to real delivery or location services. You can still browse products and build a demo cart.";
  if (/price|cost|cheap|under/.test(q)) return "Prices are shown on product cards. Search for an item and tap ADD to put it in your cart.";
  if (/how|help|what can|features|work/.test(q)) return "Use the category tabs to filter products, search by name, and tap ADD. My Cart shows your selections and estimated total.";
  if (/recipe|breakfast|snack|dinner|ingredient|cook|food/.test(q)) return "For a quick breakfast, pair Greek yogurt with strawberries. For a snack, try sourdough with avocado. Search those items in the catalog.";
  if (/fruit|mango|strawberr|avocado|drink|coffee|milk|yogurt|bread/.test(q)) return "Search that product in the catalog or use the category tabs to find it in the product stream.";
  return "I can help with this demo, products, prices, grocery ideas, and using the cart. Live internet and real-time information aren’t connected in this offline version.";
}
function Bubble({ role, children }: { role: Turn["role"]; children: React.ReactNode }) { return <div className={`flex ${role === "user" ? "justify-end" : "justify-start"}`}><p className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-6 ${role === "user" ? "bg-[#ed6a2c] text-white" : "border border-zinc-100 bg-white text-zinc-800 shadow-sm"}`}>{children}</p></div>; }
export function ChatBox({ intro, suggestions = prompts, send }: { intro: string; suggestions?: string[]; send?: (history: Turn[]) => Promise<string> }) {
  const [turns, setTurns] = useState<Turn[]>([]); const [input, setInput] = useState("");
  async function submit(raw: string) {
    const q = raw.trim(); if (!q) return;
    const history: Turn[] = [...turns, { role: "user", content: q }]; setTurns(history); setInput("");
    if (send) { try { const reply = await send(history); setTurns([...history, { role: "assistant", content: reply }]); } catch (error) { setTurns([...history, { role: "assistant", content: `Sorry, I couldn’t answer: ${error instanceof Error ? error.message : "please try again."}` }]); } }
    else setTurns([...history, { role: "assistant", content: localAnswer(q) }]);
  }
  return <div className="flex h-full min-h-[390px] flex-col"><div className="flex-1 space-y-3 overflow-y-auto bg-[#fffaf0] p-4"><Bubble role="assistant">{intro}</Bubble>{turns.length === 0 && <div className="flex flex-wrap gap-2">{suggestions.map(item => <button key={item} onClick={() => void submit(item)} className="rounded-full border border-[#e7c95a] bg-white px-3 py-2 text-left text-sm font-medium text-zinc-800 hover:bg-[#fff2b9]">{item}</button>)}</div>}{turns.map((turn, i) => <Bubble key={i} role={turn.role}>{turn.content}</Bubble>)}</div><form className="flex gap-2 border-t border-zinc-200 bg-white p-3" onSubmit={e => { e.preventDefault(); void submit(input); }}><input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask me anything…" className="h-11 min-w-0 flex-1 rounded-lg border border-zinc-300 px-3 text-sm text-zinc-900 outline-none placeholder:text-zinc-500 focus:border-[#ed6a2c]" aria-label="Message the assistant" /><button type="submit" disabled={!input.trim()} className="rounded-lg bg-[#ed6a2c] px-4 font-semibold text-white disabled:opacity-50">Send</button></form></div>;
}
export function ShoppingAssistant() { const { panel, openPanel } = useApp(); return <>{panel !== "chat" && <button onClick={() => openPanel("chat")} className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#ed6a2c] px-5 py-3 font-semibold text-white shadow-lg hover:bg-[#d75418]">✦ Ask assistant</button>}<Sheet open={panel === "chat"} onClose={() => openPanel(null)} title="✦ Blinkit Clone Assistant"><ChatBox intro="Hi! I’m your Blinkit Clone assistant. Ask about products, prices, this demo, or grocery ideas." /></Sheet></>; }
