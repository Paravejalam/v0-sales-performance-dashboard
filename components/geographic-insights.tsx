import { MapPin } from "lucide-react"
import { InsightCard } from "@/components/insight-card"
import PowerBIEmbed from "@/components/power-bi-placeholder"

interface GeographicInsightsProps {
  embedUrl: string
}

export function GeographicInsights({ embedUrl }: GeographicInsightsProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-6 pt-6 md:pt-0">
        <MapPin className="w-5 h-5 text-primary" />
        <h2 className="text-xl md:text-2xl font-semibold text-foreground">
          Geographic Concentration
        </h2>
      </div>

      <InsightCard
        title="Where is sales performance concentrated?"
        subtitle="Geographic footprint analysis"
        insights={[
          "High-performing cities drive majority of revenue",
          "Expansion decisions should consider demand saturation",
          "Underperforming cities may require targeted interventions",
        ]}
      >
        <PowerBIEmbed
          title="Top Cities & Brand-wise GMV Distribution"
          embedUrl={embedUrl}
        />
      </InsightCard>
    </div>
  )
}
