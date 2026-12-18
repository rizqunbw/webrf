import * as React from "react"
import { createRoot } from "react-dom/client"
import { motion } from "motion/react"
import { Trophy, Zap, Package, Star, Mountain } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CountingNumber } from "@/components/animate-ui/primitives/texts/counting-number"

const groups = [
  { icon: Zap, color: "text-cyan-300", label: "EXP Rate", range: "Lv 1-66", normal: 99999, premium: 99999 },
  { icon: Package, color: "text-cyan-300", label: "Drop Rate", range: "", normal: 10, premium: 25 },
  { icon: Star, color: "text-violet-300", label: "Animus EXP", range: "", normal: 99999, premium: 99999 },
  { icon: Mountain, color: "text-cyan-300", label: "Mining Rate", range: "", normal: 5, premium: 10 },
]
const fade = { hidden: { opacity: 0, y: 14, filter: "blur(6px)" }, show: (i: number) => ({ opacity: 1, y: 0, filter: "blur(0px)", transition: { delay: i * 0.09, type: "spring" as const, stiffness: 160, damping: 20 } }) }

function Line({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }} transition={{ delay, type: "spring", stiffness: 90, damping: 22 }} className="origin-center">
      <Separator className="bg-white/10" />
    </motion.div>
  )
}

function Side({ value, premium, delay }: { value: number; premium?: boolean; delay: number }) {
  return (
    <motion.div whileHover={{ y: -3, scale: 1.04 }} transition={{ type: "spring", stiffness: 300, damping: 18 }} className="flex flex-col items-center gap-1.5">
      <div className={`text-lg font-semibold tracking-tight tabular-nums ${premium ? "text-amber-300" : "text-zinc-50"}`}>
        x<CountingNumber number={value} delay={delay} transition={{ stiffness: 70, damping: 22 }} />
      </div>
      <Badge variant={premium ? "default" : "secondary"} className={premium ? "bg-amber-400/15 text-amber-300 text-[10px]" : "text-[10px] text-zinc-300"}>
        {premium ? "Premium" : "Normal"}
      </Badge>
    </motion.div>
  )
}

function App() {
  return (
    <div>
      <motion.div custom={0} variants={fade} initial="hidden" animate="show" className="flex items-center justify-center gap-2 pb-3">
        <motion.span whileHover={{ scale: 1.15, rotate: -6 }} className="text-amber-300"><Trophy size={18} /></motion.span>
        <span className="text-sm font-medium text-zinc-300">Max Level</span>
        <span className="text-xl font-semibold tracking-tight tabular-nums"><CountingNumber number={66} transition={{ stiffness: 70, damping: 22 }} /></span>
      </motion.div>
      <Line delay={0.15} />
      <div className="grid grid-cols-2 gap-x-6 gap-y-5 pt-4">
        {groups.map((g, i) => (
          <motion.div key={g.label} custom={i + 1} variants={fade} initial="hidden" animate="show">
            <div className="flex items-center justify-center gap-1.5 pb-2">
              <motion.span whileHover={{ scale: 1.2, rotate: 6 }} className={g.color}><g.icon size={15} /></motion.span>
              <span className="text-[13px] font-medium text-zinc-200">{g.label}</span>
              {g.range && <span className="text-[11px] text-zinc-500">{g.range}</span>}
            </div>
            <div className="flex items-start justify-center gap-7">
              <Side value={g.normal} delay={i * 0.1} />
              <Side value={g.premium} premium delay={i * 0.1 + 0.05} />
            </div>
          </motion.div>
        )).flatMap((el, i) => i === 1 ? [el, <div key="line" className="col-span-2"><Line delay={0.35} /></div>] : [el])}
      </div>
    </div>
  )
}

const el = document.getElementById("thunder-rate-root")
if (el && !el.dataset.mounted) { el.dataset.mounted = "1"; createRoot(el).render(<App />) }
