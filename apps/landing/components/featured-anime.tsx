import { animeData } from "@/lib/data/anime"
import { AnimeCard } from "@/components/anime-card"

export function FeaturedAnime() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Trending Now
            </h2>
            <p className="mt-2 text-muted-foreground">
              The most popular anime our community is watching right now.
            </p>
          </div>
        </div>

        <div className="mt-10 flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {animeData.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      </div>
    </section>
  )
}
