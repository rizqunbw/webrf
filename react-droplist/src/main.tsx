import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence } from "motion/react";
import { Search, ChevronDown, Package, Swords } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
type Data = { items: string[]; monsters: [string, number, [number, number][]][] };
const RAW = "https://raw.githubusercontent.com/rizqunbw/webrf/refs/heads/main/public/rfthunderwar/droplist/drop-data.json";
const fmt = (p: number) => { const v = p / 10000; return (v >= 10 ? v.toFixed(1) : v >= 1 ? v.toFixed(2) : v >= 0.01 ? v.toFixed(3) : v.toFixed(4)).replace(/\.?0+$/, "") + "%"; };
function App() {
  const [data, setData] = useState<Data | null>(null);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [limit, setLimit] = useState(40);
  useEffect(() => { fetch(RAW).then(r => r.json()).then(setData).catch(() => {}); }, []);
  const list = useMemo(() => {
    if (!data) return [];
    const s = q.trim().toLowerCase();
    if (!s) return data.monsters;
    return data.monsters.filter(m => m[0].toLowerCase().includes(s) || m[2].some(d => data.items[d[0]].toLowerCase().includes(s)));
  }, [data, q]);
  if (!data) return <div className="py-10 text-center text-sm text-zinc-400">Loading drop data…</div>;
  const s = q.trim().toLowerCase();
  return (
    <div className="w-full text-left">
      <div className="relative mx-auto max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
        <input value={q} onChange={e => { setQ(e.target.value); setLimit(40); }} placeholder="Search monster or item…"
          className="w-full rounded-full bg-white/5 py-2.5 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-500" />
      </div>
      <p className="mt-3 text-center text-xs text-zinc-500">{list.length} monsters · drop chance per kill</p>
      <div className="mt-4 space-y-1">
        {list.slice(0, limit).map((m, i) => {
          const key = m[0] + m[1];
          const isOpen = open === key;
          const drops = s && !m[0].toLowerCase().includes(s) ? m[2].filter(d => data.items[d[0]].toLowerCase().includes(s)) : m[2];
          return (
            <motion.div key={key} initial={{ opacity: 0, y: 8, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: Math.min(i, 12) * 0.03, type: "spring", stiffness: 260, damping: 26 }}>
              <button onClick={() => setOpen(isOpen ? null : key)} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-white/5">
                <Swords className="h-4 w-4 shrink-0 text-amber-400/80" />
                <span className="flex-1 text-sm font-medium text-zinc-100">{m[0]}</span>
                <Badge variant="secondary">Lv {m[1]}</Badge>
                <span className="hidden text-xs text-zinc-500 sm:inline">{m[2].length} drops</span>
                <ChevronDown className={`h-4 w-4 text-zinc-500 transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ type: "spring", stiffness: 300, damping: 32 }} className="overflow-hidden">
                    <div className="grid grid-cols-1 gap-x-8 px-3 pb-3 pt-1 sm:grid-cols-2">
                      {drops.map(d => (
                        <div key={d[0]} className="flex items-center gap-2 py-1 text-[13px]">
                          <Package className="h-3.5 w-3.5 shrink-0 text-cyan-400/70" />
                          <span className="flex-1 text-zinc-300">{data.items[d[0]]}</span>
                          <span className="font-medium tabular-nums text-amber-300">{fmt(d[1])}</span>
                        </div>
                      ))}
                    </div>
                    <Separator className="bg-white/10" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
      {list.length > limit && <button onClick={() => setLimit(limit + 60)} className="mx-auto mt-5 block rounded-full bg-white/5 px-5 py-2 text-sm text-zinc-200 transition hover:bg-white/10">Show more</button>}
      {list.length === 0 && <p className="py-10 text-center text-sm text-zinc-500">No monster or item found.</p>}
    </div>
  );
}
const el = document.getElementById("thunder-droplist");
if (el) createRoot(el).render(<App />);
