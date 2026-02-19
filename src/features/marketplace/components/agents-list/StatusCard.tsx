export function StatusCard({
    title,
    description,
    action,
  }: {
    title: string
    description: string
    action?: React.ReactNode
  }) {
    return (
      <div className="bg-background text-foreground rounded-2xl border border-gray-200 shadow-sm p-8 text-center">
        <h2 className="text-lg font-semibold text-foreground mb-2">{title}</h2>
        <p className="text-muted-foreground mb-6">{description}</p>
        {action}
      </div>
    )
  }