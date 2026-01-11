import { Header } from "@/components/header"
import { KpiStrip } from "@/components/kpi-strip"
import { GeographicInsights } from "@/components/geographic-insights"
import { OperationalPerformance } from "@/components/operational-performance"
import { StoreTypeAnalysis } from "@/components/store-type-analysis"
import { PaymentBehavior } from "@/components/payment-behavior"
import { DeepDiveSection } from "@/components/deep-dive-section"
import { Footer } from "@/components/footer"
import { InsightsSection } from "@/components/insights-section"
import PowerBIEmbed from "@/components/power-bi-placeholder"

const POWERBI_BASE_URL =
  "https://app.powerbi.com/view?r=eyJrIjoiZDRiM2IyNWYtZTAxZi00YzEyLThmNzEtMmE2YWFmYTU3YWIwIiwidCI6IjRkN2FiZGM2LWQ5NDMtNDEwMC04Y2NjLTRkYTQ1MzA5YzI0MiJ9&embedImagePlaceholder=true"

export default function Home() {
  return (
    <div className="flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Page Title Section */}
        <div className="container mx-auto px-4 py-8 md:px-6 lg:px-8 scroll-mt-28">
          <h1 className="text-3xl md:text-4xl font-semibold text-foreground tracking-tight">
            Sales Performance Dashboard
          </h1>
          <p className="text-muted-foreground mt-2 text-base md:text-lg">Store & City Operations Overview</p>
        </div>

        {/* KPI Strip - Sticky */}
        <KpiStrip />

        {/* Executive Summary - Primary Landing Page & Default Interaction Anchor */}
        <section className="container mx-auto px-4 py-12 md:px-6 lg:px-8 scroll-mt-28">
          <PowerBIEmbed
            title="Executive Summary & KPI Overview"
            embedUrl={POWERBI_BASE_URL}
            pageName="Summary"
            isMainDashboard={true}
          />
          <p className="text-xs text-muted-foreground mt-3 text-center">
            This Summary page serves as the anchor for all interactive exploration. All users should begin here before
            navigating to detailed analytics below.
          </p>
        </section>

        {/* Executive Insights Summary */}
        <section className="container mx-auto px-4 py-12 md:px-6 lg:px-8 scroll-mt-36">
          <InsightsSection />
        </section>

        {/* Geographic Insights */}
        <section
          id="section-revenue"
          className="container mx-auto px-4 pt-16 pb-12 md:px-6 lg:px-8 scroll-mt-20 md:scroll-mt-28"
        >
          <GeographicInsights embedUrl={POWERBI_BASE_URL} />
        </section>

        {/* Operational Performance */}
        <section id="section-operations" className="container mx-auto px-4 py-12 md:px-6 lg:px-8 bg-muted/30 scroll-mt-36">
          <OperationalPerformance />

          <div className="mt-6">
            <PowerBIEmbed
              title="Store & City Operations - Operational Efficiency"
              embedUrl={POWERBI_BASE_URL}
              pageName="Store & City Operations"
            />
          </div>
        </section>

        {/* Store Type Analysis */}
        <section className="container mx-auto px-4 py-12 md:px-6 lg:px-8 scroll-mt-36">
          <StoreTypeAnalysis />
        </section>

        {/* Payment Behavior */}
        <section className="container mx-auto px-4 py-12 md:px-6 lg:px-8 bg-muted/30">
          <PaymentBehavior />
        </section>

        {/* Deep Dive Section */}
        <section id="section-deep-dive" className="container mx-auto px-4 py-12 md:px-6 lg:px-8 scroll-mt-36">
          <DeepDiveSection />

          <div className="mt-6">
            <PowerBIEmbed title="Detailed KPI & Trend Analysis" embedUrl={POWERBI_BASE_URL} pageName="Summary" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
