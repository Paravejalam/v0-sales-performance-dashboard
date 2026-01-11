export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-12">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-muted-foreground">
          <div className="flex flex-col md:flex-row items-center gap-3 md:gap-8">
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#F2C811]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              Powered by Microsoft Power BI
            </span>
            <span className="hidden md:inline text-border">•</span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" viewBox="0 0 76 65" fill="currentColor">
                <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
              </svg>
              Deployed on Vercel
            </span>
          </div>
          <div className="text-center md:text-right">
            <span>Designed & Interpreted by </span>
            <span className="font-medium text-foreground">Paravej Alam</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
<p className="text-xs text-muted-foreground mt-2">
  Built with Power BI · Next.js · Tailwind · Vercel
</p>
