import { Suspense } from "react"
import { AnimeGrid } from "@/components/anime-grid"
import { GenreChips } from "@/components/genre-chips"
import { filterByGenre, ANIME_LIST } from "@/lib/data/anime"

export default async function BrowsePage({ searchParams }: { searchParams: Promise<{ genre?: string }> }) {
  const params = await searchParams
  const genreId = params.genre
  const animeList = genreId ? filterByGenre(genreId) : ANIME_LIST

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="mb-6 text-2xl font-bold">Browse Anime</h1>

      <Suspense fallback={<div>Loading genres...</div>}>
        <GenreChips activeGenre={genreId} />
      </Suspense>

      <div className="mt-6">
        <AnimeGrid animeList={animeList} />
      </div>
    </div>
  )
}
