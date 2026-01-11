import { Card } from "@/components/ui/card"
import type { ReactNode } from "react"

interface InsightCardProps {
  title: string
  subtitle: string
  insights: string[]
  children?: ReactNode
}

export function InsightCard({ title, subtitle, insights, children }: InsightCardProps) {
  return (
    <Card className="bg-card border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="p-6 md:p-8">
        {/* Title Section */}
        <div className="mb-6">
          <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-1">{title}</h3>
          <p className="text-sm md:text-base text-muted-foreground">{subtitle}</p>
        </div>

        {/* Insights List */}
        <div className="mb-8 space-y-3">
          <p className="text-sm font-medium text-foreground">What this means</p>
          <ul className="space-y-2">
            {insights.map((insight, idx) => (
              <li key={idx} className="flex gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                <span className="text-sm text-foreground">{insight}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Power BI Placeholder */}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </Card>
  )
}
