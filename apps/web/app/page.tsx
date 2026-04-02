import { HeroBanner } from "@/components/hero-banner"
import { AnimeCarousel } from "@/components/anime-carousel"
import { ContinueWatching } from "@/components/continue-watching"
import { ANIME_LIST, getTrendingAnime, getRecentlyAdded, DUMMY_CONTINUE_WATCHING } from "@/lib/data/anime"

export default function HomePage() {
  const featured = ANIME_LIST.find((a) => a.id === "attack-on-titan")!
  const trending = getTrendingAnime()
  const recent = getRecentlyAdded()
  const actionAnime = ANIME_LIST.filter((a) => a.genres.includes("action")).slice(0, 8)
  const romanceAnime = ANIME_LIST.filter((a) => a.genres.includes("romance")).slice(0, 8)
  const comedyAnime = ANIME_LIST.filter((a) => a.genres.includes("comedy")).slice(0, 8)

  return (
    <div>
      <HeroBanner anime={featured} />

      <div className="container mx-auto flex flex-col gap-8 px-4 py-8">
        {DUMMY_CONTINUE_WATCHING.length > 0 && (
          <section>
            <h2 className="mb-4 text-xl font-bold">Continue Watching</h2>
            <ContinueWatching />
          </section>
        )}

        <section>
          <h2 className="mb-4 text-xl font-bold">Trending Now</h2>
          <AnimeCarousel animeList={trending} />
        </section>

        <section>
          <h2 className="mb-4 text-xl font-bold">Recently Added</h2>
          <AnimeCarousel animeList={recent} />
        </section>

        <section>
          <h2 className="mb-4 text-xl font-bold">Action</h2>
          <AnimeCarousel animeList={actionAnime} />
        </section>

        <section>
          <h2 className="mb-4 text-xl font-bold">Romance</h2>
          <AnimeCarousel animeList={romanceAnime} />
        </section>

        <section>
          <h2 className="mb-4 text-xl font-bold">Comedy</h2>
          <AnimeCarousel animeList={comedyAnime} />
        </section>
      </div>
    </div>
  )
}
