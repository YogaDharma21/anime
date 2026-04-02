import {
  Search,
  ListPlus,
  PlayCircle,
  Compass,
  MonitorPlay,
  SunMoon,
} from "lucide-react"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"

const features = [
  {
    icon: Search,
    title: "Smart Search",
    description:
      "Find any anime instantly by title, genre, or studio with debounced live results.",
  },
  {
    icon: ListPlus,
    title: "Watchlist & History",
    description:
      "Save favorites and never lose your place — your list syncs across sessions.",
  },
  {
    icon: PlayCircle,
    title: "Continue Watching",
    description:
      "Pick up exactly where you left off with progress tracking per episode.",
  },
  {
    icon: Compass,
    title: "Genre Discovery",
    description:
      "Explore 16+ genres from Action to Slice of Life and everything in between.",
  },
  {
    icon: MonitorPlay,
    title: "Custom Player",
    description:
      "Full controls: volume, skip intro, fullscreen — all built right into the browser.",
  },
  {
    icon: SunMoon,
    title: "Dark & Light Mode",
    description:
      "Easy on your eyes, day or night. Toggle with a single keypress.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to watch anime
          </h2>
          <p className="mt-4 text-muted-foreground">
            Built for fans who want more than just a video player. AniStream
            gives you the tools to discover, organize, and enjoy anime your way.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <CardHeader>
                <div className="mb-2 inline-flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <feature.icon className="size-5" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
