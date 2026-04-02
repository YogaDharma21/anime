import type { Anime } from "@/lib/types"
import { AnimeCard } from "@/components/anime-card"

export function AnimeGrid({ animeList }: { animeList: Anime[] }) {
  if (animeList.length === 0) {
    return (
      <div className="flex min-h-[200px] items-center justify-center">
        <p className="text-muted-foreground">No anime found.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {animeList.map((anime) => (
        <AnimeCard key={anime.id} anime={anime} />
      ))}
    </div>
  )
}
