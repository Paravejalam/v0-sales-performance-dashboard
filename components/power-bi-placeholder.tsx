"use client"

import { useState } from "react"
import { AlertTriangle, RefreshCcw } from "lucide-react"

interface PowerBIEmbedProps {
  title: string
  embedUrl: string
  pageName?: string
  isMainDashboard?: boolean
}

export default function PowerBIEmbed({
  title,
  embedUrl,
  pageName,
  isMainDashboard = false,
}: PowerBIEmbedProps) {
  const [loading, setLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  // Force Summary as entry point for main dashboard
  const defaultPageName = isMainDashboard ? "Summary" : pageName
  const fullUrl = defaultPageName
    ? `${embedUrl}&pageName=${encodeURIComponent(defaultPageName)}`
    : embedUrl

  return (
    <div className="bg-card rounded-xl border border-border shadow-sm p-4">
      <div className="mb-3">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <p className="text-xs text-muted-foreground">
          {isMainDashboard
            ? "Primary Landing Page – All navigation starts here"
            : "Interactive Power BI Report"}
        </p>
      </div>

      <div className="relative w-full overflow-hidden rounded-lg border border-border">
        {/* 🔄 Loading State */}
        {loading && !hasError && (
          <div className="absolute inset-0 z-10 flex items-center justify-center text-sm text-muted-foreground bg-background/60 backdrop-blur">
            Loading report…
          </div>
        )}

        {/* ❌ Error State */}
        {hasError && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-background/80">
            <AlertTriangle className="w-5 h-5 text-destructive mb-2" />
            <p className="text-sm font-medium mb-1">
              Failed to load Power BI report
            </p>
            <p className="text-xs text-muted-foreground mb-3">
              Session expired or network issue
            </p>
            <button
              onClick={() => {
                setHasError(false)
                setLoading(true)
              }}
              className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-md border hover:bg-muted"
            >
              <RefreshCcw className="w-3 h-3" />
              Retry
            </button>
          </div>
        )}

        {/* 🧠 Power BI iframe */}
        <iframe
          src={fullUrl}
          className="w-full h-[75vh] sm:h-[70vh] lg:h-[600px]"
          loading="lazy"
          allow="fullscreen"
          onLoad={() => setLoading(false)}
          onError={() => {
            setLoading(false)
            setHasError(true)
          }}
        />
      </div>
    </div>
  )
}
