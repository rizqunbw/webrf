import * as React from "react"
import { createRoot } from "react-dom/client"
import { motion } from "motion/react"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

// Komponen bareng semua fitur Thunder yang isinya masih "Coming soon".
// Stack sama persis kayak rate/droplist: React asli + shadcn/ui (Badge,
// Separator) + Animate UI/Motion (blur-fade spring) + Lucide, di-bundle
// 1 file JS per fitur. Tanpa border/background kartu, garis tipis aja,
// font inherit dari web, full English.
export type Row = { icon: any; color: string; label: string; note?: string }

const fade = {
  hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
  show: (i: number) => ({
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { delay: i * 0.09, type: "spring" as const, stiffness: 160, damping: 20 },
  }),
}

function Line({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }}
      transition={{ delay, type: "spring", stiffness: 90, damping: 22 }} className="origin-center"
    >
      <Separator className="bg-white/10" />
    </motion.div>
  )
}

export function mountFeature(id: string, rows: Row[]) {
  function App() {
    return (
      <div className="w-full">
        {rows.map((r, i) => (
          <React.Fragment key={r.label}>
            {i > 0 && <Line delay={0.15 + i * 0.09} />}
            <motion.div
              custom={i} variants={fade} initial="hidden" animate="show"
              className="flex w-full items-center gap-4 py-4"
            >
              <motion.span whileHover={{ scale: 1.2, rotate: 6 }} className={r.color}>
                <r.icon size={28} />
              </motion.span>
              <span className="text-xl font-medium text-zinc-100">{r.label}</span>
              <span className="ml-auto">
                <Badge variant="secondary" className="bg-amber-400/15 text-sm text-amber-300">
                  {r.note ?? "Coming soon"}
                </Badge>
              </span>
            </motion.div>
          </React.Fragment>
        ))}
        <Line delay={0.15 + rows.length * 0.09} />
      </div>
    )
  }
  const el = document.getElementById(`thunder-${id}-root`)
  if (el && !el.dataset.mounted) { el.dataset.mounted = "1"; createRoot(el).render(<App />) }
}
