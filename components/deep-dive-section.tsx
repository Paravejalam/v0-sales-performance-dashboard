import { Lightbulb } from "lucide-react"
import { Card } from "@/components/ui/card"

const diagnosticCategories = [
  {
    title: "City-Level Diagnostics",
    insights: ["High GMV + Low Orders → Premium purchase behavior", "High Orders + Low GMV → Discount-driven demand"],
  },
  {
    title: "Store Efficiency Signals",
    insights: [
      "High volume stores require optimized staffing",
      "Low contribution stores indicate optimization opportunities",
    ],
  },
  {
    title: "Expansion Readiness",
    insights: [
      "Cities with stable order growth are ideal for expansion",
      "Volatile demand cities need deeper analysis",
    ],
  },
]

export function DeepDiveSection() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-8">
        <Lightbulb className="w-5 h-5 text-primary" />
        <h2 className="text-2xl font-semibold text-foreground">Deep Dive Analysis</h2>
      </div>

      <div className="text-sm text-muted-foreground mb-6 bg-accent p-4 rounded-lg">
        <p className="font-medium text-foreground mb-2">💡 Contextual Insights</p>
        <p>
          Hover over dashboard visuals to see contextual metrics: Orders, GMV, Revenue, and AOV for selected cities and
          store types. This enables micro-level understanding and eliminates need for separate drill-down pages.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {diagnosticCategories.map((category) => (
          <Card key={category.title} className="bg-card border-border p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-foreground mb-4">{category.title}</h3>
            <ul className="space-y-3">
              {category.insights.map((insight, idx) => (
                <li key={idx} className="flex gap-3 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                  <span className="text-foreground">{insight}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      {/* Data Trust Section */}
      <Card className="bg-accent/50 border-border p-6 rounded-lg mt-8">
        <h3 className="font-semibold text-foreground mb-4">📊 Data Trust & Methodology</h3>
        <ul className="space-y-2 text-sm text-foreground">
          <li className="flex gap-2">
            <span>✓</span>
            <span>All metrics use standardized business definitions</span>
          </li>
          <li className="flex gap-2">
            <span>✓</span>
            <span>Filters apply globally across all visuals</span>
          </li>
          <li className="flex gap-2">
            <span>✓</span>
            <span>Tooltips reflect context-aware aggregations</span>
          </li>
          <li className="flex gap-2">
            <span>✓</span>
            <span>Visuals are synchronized with Power BI interactions</span>
          </li>
        </ul>
      </Card>
    </div>
  )
}
