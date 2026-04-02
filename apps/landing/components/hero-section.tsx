import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, ArrowRight } from "lucide-react"

const genreChips = [
  "Action",
  "Romance",
  "Fantasy",
  "Sci-Fi",
  "Thriller",
  "Comedy",
]

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-32 sm:pt-40">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Badge variant="outline" className="mb-6">
              <Play className="mr-1 size-3" />
              Now streaming
            </Badge>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Your Anime.{" "}
              <span className="text-primary">Your Way.</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Stream thousands of anime titles, track your watchlist, and pick up
              where you left off — all in one place.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                size="lg"
                nativeButton={false}
                render={<Link href="/" />}
              >
                Start Watching Free
                <ArrowRight className="ml-2 size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                render={<Link href="#features" />}
              >
                Browse Catalog
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {genreChips.map((genre) => (
                <Badge key={genre} variant="secondary">
                  {genre}
                </Badge>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden rounded-4xl bg-muted shadow-2xl ring-1 ring-foreground/5 dark:ring-foreground/10">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="rounded-2xl bg-background/80 p-4 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <div className="size-12 rounded-xl bg-primary/20" />
                    <div>
                      <div className="h-3 w-32 rounded-full bg-foreground/20" />
                      <div className="mt-1.5 h-2 w-24 rounded-full bg-foreground/10" />
                    </div>
                  </div>
                  <div className="mt-3 h-1.5 w-full rounded-full bg-foreground/5">
                    <div className="h-full w-2/3 rounded-full bg-primary" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
