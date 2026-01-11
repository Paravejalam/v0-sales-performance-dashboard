export function DashboardCard() {
  return (
    <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
      {/* Card Header */}
      <div className="px-6 py-4 border-b border-border bg-muted/50">
        <p className="text-xs text-muted-foreground mt-1">
          Interactive analytics dashboard · Data updates dynamically with filters
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-[#F2C811]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-500"></span>
                <span className="text-xs font-medium text-green-600">
                  Live Analytics
                </span>
              </div>
            </div>
          </div>
          <span className="text-xs text-muted-foreground">Embedded Dashboard</span>
        </div>
      </div>
{/* Embedded Power BI report enables real-time interactive analytics
    including drilldowns, tooltips, and cross-filtering */}
      {/* Iframe Container */}
      <div className="relative w-full" style={{ paddingBottom: "62%" }}>
        <iframe
          title="CartShop Sales Performance Dashboard"
          className="absolute top-0 left-0 w-full h-full"
          src="https://app.powerbi.com/view?r=eyJrIjoiZDRiM2IyNWYtZTAxZi00YzEyLThmNzEtMmE2YWFmYTU3YWIwIiwidCI6IjRkN2FiZGM2LWQ5NDMtNDEwMC04Y2NjLTRkYTQ1MzA5YzI0MiJ9&embedImagePlaceholder=true"
          frameBorder="0"
          allowFullScreen
        />
      <div className="px-6 py-3 text-xs text-muted-foreground bg-background border-t">
           className="absolute top-0 left-0 w-full h-full rounded-b-xl"
        Tip: Use filters and hover on visuals to explore city-level, store-level,
        and payment behavior insights in detail.
      </div>
      </div>
    </div>
  )
}
