import Link from "next/link"
import { Button } from "@/components/ui/button"

export function CtaBanner() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-4xl bg-primary px-8 py-16 text-center text-primary-foreground sm:px-16 sm:py-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_60%)]" />
          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to start your anime journey?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-primary-foreground/80">
              Join AniStream and start watching today. Browse, track, and stream
              your favorite anime — all in one place.
            </p>
            <Button
              size="lg"
              nativeButton={false}
              className="mt-8 bg-background text-foreground hover:bg-background/90"
              render={<Link href="/" />}
            >
              Get Started Free
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
