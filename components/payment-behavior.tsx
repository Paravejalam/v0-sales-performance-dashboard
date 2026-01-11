import { CreditCard } from "lucide-react"
import { InsightCard } from "@/components/insight-card"
import PowerBIEmbed from "@/components/power-bi-placeholder"

export function PaymentBehavior() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <CreditCard className="w-5 h-5 text-primary" />
        <h2 className="text-2xl font-semibold text-foreground">Payment Behavior Analysis</h2>
      </div>

      <InsightCard
        title="How do customers prefer to pay?"
        subtitle="Payment type preferences and impact on AOV"
        insights={[
          "Prepaid transactions show higher average order value compared to COD",
          "COD-heavy regions may face higher return risk",
          "Prepaid adoption improves cash flow and reduces volatility",
        ]}
      >
        <PowerBIEmbed
          title="Payment Type Filter & Metrics"
          embedUrl="https://app.powerbi.com/view?r=eyJrIjoiZDRiM2IyNWYtZTAxZi00YzEyLThmNzEtMmE2YWFmYTU3YWIwIiwidCI6IjRkN2FiZGM2LWQ5NDMtNDEwMC04Y2NjLTRkYTQ1MzA5YzI0MiJ9&embedImagePlaceholder=true"
        />
      </InsightCard>
    </div>
  )
}
