"use client"

import { TrendingUp, ShoppingCart, IndianRupee, Percent, Map } from "lucide-react"
import { useState } from "react"
export type ActiveKpiId = string | null

export function KpiStrip() {
  const [activeKpi, setActiveKpi] = useState<string | null>(null)

const kpis = [
  {
    id: "revenue",
    label: "Total Revenue",
    value: "₹48.2M",
    delta: "+12.4%",
    icon: IndianRupee,
    target: "section-revenue",
  },
  {
    id: "orders",
    label: "Total Orders",
    value: "182K",
    delta: "+9.1%",
    icon: ShoppingCart,
    target: "section-operations",
  },
  {
    id: "aov",
    label: "Avg Order Value",
    value: "₹2,645",
    delta: "+4.3%",
    icon: TrendingUp,
    target: "section-revenue",
  },
  {
    id: "cities",
    label: "Active Cities",
    value: "126",
    delta: "+6",
    icon: Map,
    target: "section-revenue",
  },
  {
    id: "growth",
    label: "Growth Rate",
    value: "18.7%",
    delta: "+2.1%",
    icon: Percent,
    target: "section-operations",
  },
]

  return (
    <section className="sticky top-14 md:top-14 lg:top-20 z-30 bg-background/80 backdrop-blur border-b border-border">
      <div className="container mx-auto px-4 py-3 md:px-6 lg:px-8">
        <div
          className="
            flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory
            lg:grid lg:grid-cols-5 lg:overflow-visible
          "
        >
          {kpis.map((kpi) => (
            <div
              key={kpi.id}
              onClick={() => {
                setActiveKpi(kpi.id)

                const section = document.getElementById(kpi.target)
                if (!section) return

                section.scrollIntoView({ behavior: "smooth", block: "start" })

                section.classList.add("kpi-highlight")
                setTimeout(() => {
                  section.classList.remove("kpi-highlight")
                }, 2000)
              }}
              className={`min-w-[210px] lg:min-w-0 snap-start bg-card rounded-xl border shadow-sm
                px-4 py-3 cursor-pointer transition
                hover:scale-[1.01] active:scale-[0.99]
                ${
                  activeKpi === kpi.id
                    ? "border-primary ring-2 ring-primary/30"
                    : "border-border hover:ring-2 hover:ring-primary/20"
                }
              `}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-[11px] text-muted-foreground font-medium uppercase tracking-wide">
                  {kpi.label}
                </p>
                <kpi.icon className="w-4 h-4 text-primary" />
              </div>

              <div className="flex items-end justify-between">
                <h3 className="text-xl font-bold text-foreground">
                  {kpi.value}
                </h3>
                <span
                  className={`text-[11px] font-medium ${
                    kpi.delta.startsWith("-")
                      ? "text-red-500"
                      : "text-emerald-600"
                  }`}
                >
                  {kpi.delta}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
