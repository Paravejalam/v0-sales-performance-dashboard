import { ShoppingCart, Radio } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-primary-foreground">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-semibold text-foreground tracking-tight">CartShop</span>
              <span className="text-xs text-muted-foreground">Analytics</span>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground bg-accent px-3 py-1 rounded-full">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="hidden md:inline">Live Analytics</span>
              <span className="md:hidden">Live</span>
            </div>
            <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground bg-accent px-3 py-1 rounded-full">
              <Radio className="w-3 h-3" />
              <span>Synced</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
