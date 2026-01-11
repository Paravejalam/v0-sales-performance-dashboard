import { Layers } from "lucide-react"
import { InsightCard } from "@/components/insight-card"
import PowerBIEmbed from "@/components/power-bi-placeholder"

export function StoreTypeAnalysis() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <Layers className="w-5 h-5 text-primary" />
        <h2 className="text-2xl font-semibold text-foreground">Store Type Contribution Analysis</h2>
      </div>

      <InsightCard
        title="Which store formats drive business value?"
        subtitle="Store type contribution to GMV"
        insights={[
          "ST04 is the revenue backbone - dominates GMV contribution",
          "ST02 and ST01 show limited contribution",
          "Store expansion should prioritize high-efficiency formats",
        ]}
      >
        <PowerBIEmbed
          title="Store Type Contribution to GMV"
          embedUrl="https://app.powerbi.com/view?r=eyJrIjoiZDRiM2IyNWYtZTAxZi00YzEyLThmNzEtMmE2YWFmYTU3YWIwIiwidCI6IjRkN2FiZGM2LWQ5NDMtNDEwMC04Y2NjLTRkYTQ1MzA5YzI0MiJ9&embedImagePlaceholder=true"
        />
      </InsightCard>
    </div>
  )
}
