import { stats, genres } from "@/lib/data/anime"

export function StatsBar() {
  return (
    <section className="border-y bg-muted/50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          <div className="text-center">
            <div className="text-4xl font-bold tracking-tight">
              {stats.totalAnime}+
            </div>
            <div className="mt-1 text-sm text-muted-foreground">
              Anime Titles
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold tracking-tight">
              {genres.length}
            </div>
            <div className="mt-1 text-sm text-muted-foreground">
              Genres
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold tracking-tight">1</div>
            <div className="mt-1 text-sm text-muted-foreground">
              Custom Video Player
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold tracking-tight">2</div>
            <div className="mt-1 text-sm text-muted-foreground">
              Theme Modes
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
