import { Download } from "lucide-react"
import { mountFeature } from "@/feature"

mountFeature("downloads", [
  { icon: Download, color: "text-cyan-300", label: "Full Client" },
  { icon: Download, color: "text-amber-300", label: "Patch" },
])
