import { Building2 } from "lucide-react"
import { InsightCard } from "@/components/insight-card"
import PowerBIEmbed from "@/components/power-bi-placeholder"

export function OperationalPerformance() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <Building2 className="w-5 h-5 text-primary" />
        <h2 className="text-2xl font-semibold text-foreground">Operational Performance Snapshot</h2>
      </div>

      <InsightCard
        title="How efficiently are stores operating?"
        subtitle="Store and city operational load distribution"
        insights={[
          "Certain store types handle significantly higher volumes",
          "Operational efficiency varies by geography",
          "Store density impacts order fulfillment performance",
        ]}
      >
        <PowerBIEmbed
          title="Average Orders per Store / City"
          embedUrl="https://app.powerbi.com/view?r=eyJrIjoiZDRiM2IyNWYtZTAxZi00YzEyLThmNzEtMmE2YWFmYTU3YWIwIiwidCI6IjRkN2FiZGM2LWQ5NDMtNDEwMC04Y2NjLTRkYTQ1MzA5YzI0MiJ9&embedImagePlaceholder=true"
        />
      </InsightCard>
    </div>
  )
}
