import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { Search, ChevronDown, Package, Swords } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { TT_ICONS } from "./icons";
type Data = { items: string[]; monsters: [string, number, [number, number][]][] };
const RAW = "https://raw.githubusercontent.com/rizqunbw/webrf/refs/heads/main/public/rfthunderwar/droplist/drop-data.json";
const TTRAW = "https://raw.githubusercontent.com/rizqunbw/webrf/refs/heads/main/public/rfthunderwar/droplist/tooltip-data.json";
const slug = (n: string) => "n-" + n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
type TT = any;
function Tooltip({ d, labels, x, y }: { d: TT; labels: any; x: number; y: number }) {
  const rows: [string, any][] = [["type",d.type],["level",d.level??d.reqLevel],["hand",d.hand],["race",d.race],["division",d.division],["skill",d.skill],["ammo",Array.isArray(d.ammo)?d.ammo.join(", "):d.ammo],["durability",d.durability],["attack",d.attack],["force",d.force],["avgDefPwr",d.avgDefPwr],["avgDefRange",d.avgDefRange],["defSuccessRate",d.defSuccessRate],["element",d.element],["cast",d.cast],["special",Array.isArray(d.special)?d.special.join("\n"):d.special],["target",Array.isArray(d.target)?d.target.join(", "):d.target],["castDelay",d.castDelay],["useStatus",d.useStatus],["rental",d.rental]];
  // Portal ke document.body: ancestor CMS/motion yang punya transform/filter
  // bikin position:fixed nempel ke ancestor itu, bukan viewport -> tooltip
  // lari ke atas & kepotong header. Di body, fixed = viewport beneran.
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{left:number,top:number}|null>(null);
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    const w = el.offsetWidth, h = el.offsetHeight, pad = 8, off = 18;
    let left = x + off + w <= window.innerWidth - pad ? x + off : x - off - w;
    let top = y + off + h <= window.innerHeight - pad ? y + off : y - off - h;
    left = Math.min(Math.max(pad, left), Math.max(pad, window.innerWidth - w - pad));
    top = Math.min(Math.max(pad, top), Math.max(pad, window.innerHeight - h - pad));
    setPos(p => (p && p.left === left && p.top === top) ? p : { left, top });
  }, [x, y, d]);
  return createPortal(<div ref={ref} className="thunder-tt pointer-events-none fixed z-[9999] w-[300px] p-3 text-[12px] leading-5" style={{ position:"fixed", zIndex:9999, pointerEvents:"none", width:300, padding:12, fontSize:12, lineHeight:"20px", visibility: pos ? "visible" : "hidden", left: pos?.left ?? x + 18, top: pos?.top ?? y + 18, background:"rgba(24,30,38,.94)", border:`1px solid ${d.titleColor||"#C8D9FF"}`, ["--tt-border" as any]:d.titleColor||"#C8D9FF", boxShadow:"0 8px 24px rgba(0,0,0,.6)", color:"#D1D1D1" }}>
    <div className="text-center text-[13px] font-semibold" style={{color:d.titleColor||"#C8D9FF"}}>{d.name}</div>
    {d.iconUrl && <img src={d.iconUrl} className="float-right ml-2 h-16 w-16" />}
    {rows.filter(r=>r[1]!=null&&r[1]!=="").map(r=><div key={r[0]} className="flex gap-2"><span className="w-[105px] shrink-0 text-right" style={{color:"#8DACDA"}}>{labels?.[r[0]]||r[0]}</span><span className="whitespace-pre-line" style={r[0]==="cast"?{color:"#00FF00"}:undefined}>{r[0]==="cast"?String(r[1]).replace(/\s+Lv\.\d+.*$/,""):String(r[1])}</span></div>)}
    {d.upgrade ? <div className="flex gap-2"><span className="w-[105px] shrink-0 text-right" style={{color:"#8DACDA"}}>{labels?.upgrade||"Upgrade"}</span><span>{Array.from({length:Math.min(d.upgrade,7)}).map((_,i)=><img key={i} src={TT_ICONS.feather} className="inline h-[22px] w-[14px] align-middle" />)}</span></div> : null}
    {Array.isArray(d.action) && <div className="flex gap-2"><span className="w-[105px] shrink-0 text-right" style={{color:"#8DACDA"}}>Action</span><span className="whitespace-nowrap">{["exchange","sell","drop","store"].map((a,i)=><img key={a} title={a} src={TT_ICONS[a+(d.action[i]?"-yes":"-no")]} className="mr-1 inline h-[22px] w-[22px] align-middle" />)}</span></div>}
    {d.desc?.length ? <><div className="clear-both mt-1" style={{color:"#8DACDA"}}>{labels?.desc||"[Description]"}</div><div>{d.desc.map((seg:any,i:number)=><span key={i} style={{color:seg[1]}}>{seg[0]}</span>)}</div></> : null}
  </div>, document.body);
}
const fmt = (p: number) => { const v = p / 10000; return (v >= 10 ? v.toFixed(1) : v >= 1 ? v.toFixed(2) : v >= 0.01 ? v.toFixed(3) : v.toFixed(4)).replace(/\.?0+$/, "") + "%"; };
function App() {
  const [data, setData] = useState<Data | null>(null);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [limit, setLimit] = useState(40);
  const [tt, setTt] = useState<any>(null);
  const [hover, setHover] = useState<{d:any,x:number,y:number}|null>(null);
  useEffect(() => { fetch(RAW).then(r => r.json()).then(setData).catch(() => {}); fetch(TTRAW).then(r=>r.json()).then(setTt).catch(()=>{}); }, []);
  const list = useMemo(() => {
    if (!data) return [];
    const s = q.trim().toLowerCase();
    if (!s) return data.monsters;
    return data.monsters.filter(m => m[0].toLowerCase().includes(s) || m[2].some(d => data.items[d[0]].toLowerCase().includes(s)));
  }, [data, q]);
  if (!data) return <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center py-10"><Spinner className="size-8 text-amber-400" /></motion.div>;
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
                      {drops.map(d => { const td = tt?.items?.[slug(data.items[d[0]])]; return (
                        <div key={d[0]} className="flex cursor-pointer items-center gap-2 py-1 text-[13px]"
                          onMouseMove={e=>td&&setHover({d:td,x:e.clientX,y:e.clientY})} onMouseLeave={()=>setHover(null)}
                          onClick={e=>td&&setHover(hover?.d===td?null:{d:td,x:e.clientX,y:e.clientY})}>
                          {td?.iconUrl ? <img src={td.iconUrl} loading="lazy" className="h-8 w-8 shrink-0" /> : <Package className="h-3.5 w-3.5 shrink-0 text-cyan-400/70" />}
                          <span className="flex-1 text-zinc-300">{data.items[d[0]]}</span>
                          <span className="font-medium tabular-nums text-amber-300">{fmt(d[1])}</span>
                        </div>); })}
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
      {hover && <Tooltip d={hover.d} labels={tt?.labels} x={hover.x} y={hover.y} />}
      {list.length === 0 && <p className="py-10 text-center text-sm text-zinc-500">No monster or item found.</p>}
    </div>
  );
}
const el = document.getElementById("thunder-droplist");
if (el) createRoot(el).render(<App />);
