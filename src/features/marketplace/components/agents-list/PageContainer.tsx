import { AppHeader } from "@/components/AppHeader";

export function PageContainer({ children }: { children: React.ReactNode }) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <AppHeader />
        <main className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">{children}</div>
        </main>
      </div>
    )
  }