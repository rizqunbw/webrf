import * as React from "react"
import { createRoot } from "react-dom/client"
import { motion } from "motion/react"
import { Trophy, Zap, Package, Star, Mountain, Hammer, Swords } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CountingNumber } from "@/components/animate-ui/primitives/texts/counting-number"

const groups = [
  { icon: Zap, color: "text-cyan-300", label: "EXP Rate", range: "Lv 1-66", normal: 99999, premium: 99999 },
  { icon: Star, color: "text-violet-300", label: "Animus EXP", range: "", normal: 99999, premium: 99999 },
  { icon: Package, color: "text-cyan-300", label: "Drop Rate", range: "", normal: 10, premium: 25 },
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

function Side({ value, premium, delay, prefix = "x", thousand = false }: { value: number; premium?: boolean; delay: number; prefix?: string; thousand?: boolean }) {
  return (
    <motion.div whileHover={{ y: -3, scale: 1.04 }} transition={{ type: "spring", stiffness: 300, damping: 18 }} className="flex flex-col items-center gap-2">
      <div className={`text-3xl font-semibold tracking-tight tabular-nums ${premium ? "text-amber-300" : "text-zinc-50"}`}>
        {prefix}<CountingNumber number={value} delay={delay} thousandSeparator={thousand ? "," : ""} transition={{ stiffness: 70, damping: 22 }} />
      </div>
      <Badge variant={premium ? "default" : "secondary"} className={premium ? "bg-amber-400/15 text-amber-300 text-xs" : "text-xs text-zinc-300"}>
        {premium ? "Premium" : "Normal"}
      </Badge>
    </motion.div>
  )
}

function TopStat({ icon: Icon, color, label, prefix = "", value, delay }: { icon: any; color: string; label: string; prefix?: string; value: number; delay: number }) {
  return (
    <motion.div custom={delay} variants={fade} initial="hidden" animate="show" className="flex items-center justify-center gap-2">
      <motion.span whileHover={{ scale: 1.15, rotate: -6 }} className={color}><Icon size={26} /></motion.span>
      <span className="text-lg font-medium text-zinc-300">{label}</span>
      <span className="text-3xl font-semibold tracking-tight tabular-nums">{prefix}<CountingNumber number={value} transition={{ stiffness: 70, damping: 22 }} /></span>
    </motion.div>
  )
}

function App() {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-3 pb-4">
        <TopStat icon={Trophy} color="text-amber-300" label="Max Level" value={66} delay={0} />
        <TopStat icon={Hammer} color="text-cyan-300" label="Max Item Upgrade" prefix="+" value={7} delay={1} />
      </div>
      <Line delay={0.15} />
      <div className="grid grid-cols-4 gap-x-4 pt-6 w-full">
        {groups.map((g, i) => (
          <motion.div key={g.label} custom={i + 2} variants={fade} initial="hidden" animate="show">
            <div className="flex items-center justify-center gap-2.5 pb-3">
              <motion.span whileHover={{ scale: 1.2, rotate: 6 }} className={g.color}><g.icon size={24} /></motion.span>
              <span className="text-lg font-medium text-zinc-200">{g.label}</span>
              {g.range && <span className="text-sm text-zinc-500">{g.range}</span>}
            </div>
            <div className="flex items-start justify-center gap-8">
              <Side value={g.normal} delay={i * 0.1} />
              <Side value={g.premium} premium delay={i * 0.1 + 0.05} />
            </div>
          </motion.div>
        ))}
      </div>
      <div className="pt-6"><Line delay={0.5} /></div>
      <motion.div custom={6} variants={fade} initial="hidden" animate="show" className="pt-5">
        <div className="flex items-center justify-center gap-2.5 pb-3">
          <motion.span whileHover={{ scale: 1.2, rotate: 6 }} className="text-rose-300"><Swords size={24} /></motion.span>
          <span className="text-lg font-medium text-zinc-200">Max PvP Point</span>
        </div>
        <div className="flex items-start justify-center gap-14">
          <Side value={50000} prefix="" thousand delay={0.4} />
          <Side value={100000} premium prefix="" thousand delay={0.45} />
        </div>
      </motion.div>
    </div>
  )
}

const el = document.getElementById("thunder-rate-root")
if (el && !el.dataset.mounted) { el.dataset.mounted = "1"; createRoot(el).render(<App />) }
