import { TrendingUp, MapPin, Package, CreditCard, Store } from "lucide-react"

const insights = [
  {
    icon: TrendingUp,
    title: "Strong Revenue Momentum",
    text: "Overall revenue grew by 12% quarter-over-quarter, driven primarily by metro and Tier-1 cities.",
  },
  {
    icon: MapPin,
    title: "Geographic Concentration",
    text: "Northeast region contributes 35% of total revenue, indicating strong regional dominance.",
  },
  {
    icon: Package,
    title: "Category Performance",
    text: "Fresh produce and dairy show the highest YoY growth at 18% and 15% respectively.",
  },
  {
    icon: CreditCard,
    title: "Payment Preference Shift",
    text: "UPI and digital wallets account for over 62% of all transactions, reducing COD dependency.",
  },
  {
    icon: Store,
    title: "Store Type Insights",
    text: "Large-format stores outperform express outlets in both order value and customer retention.",
  },
]

export function InsightsSection() {
  return (
    <section className="mb-10">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-foreground">
          Key Business Insights
        </h2>
        <p className="text-sm text-muted-foreground">
          Executive summary derived from Power BI dashboard analysis
        </p>
      </div>

      <div className="bg-card rounded-xl border border-border shadow-sm p-6">
        <ul className="space-y-5">
          {insights.map((insight, index) => (
            <li key={index} className="flex items-start gap-4">
              <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <insight.icon className="w-5 h-5 text-primary" />
              </div>

              <div>
                <p className="text-sm font-semibold text-foreground">
                  {insight.title}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {insight.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
