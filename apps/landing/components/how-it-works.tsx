const steps = [
  {
    number: "01",
    title: "Browse",
    description: "Discover anime by genre, search, or trending lists.",
  },
  {
    number: "02",
    title: "Add",
    description: "Save titles to your personal watchlist with one click.",
  },
  {
    number: "03",
    title: "Watch",
    description: "Stream with our built-in player. Pick up right where you left off.",
  },
]

export function HowItWorks() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            How it works
          </h2>
          <p className="mt-4 text-muted-foreground">
            Three simple steps to start your anime journey.
          </p>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-border lg:block" />
          <div className="grid gap-12 lg:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.number} className="relative flex flex-col items-center text-center">
                <div className="relative z-10 flex size-14 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  {step.number}
                </div>
                {index < steps.length - 1 && (
                  <div className="mt-4 h-12 w-px bg-border lg:hidden" />
                )}
                <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
