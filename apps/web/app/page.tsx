import Link from "next/link"
import { HeroBanner } from "@/components/hero-banner"
import { AnimeGrid } from "@/components/anime-grid"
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
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Trending Now</h2>
            <Link href="/browse" className="text-sm text-muted-foreground hover:text-foreground">
              See More
            </Link>
          </div>
          <AnimeGrid animeList={trending} />
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Recently Added</h2>
            <Link href="/browse" className="text-sm text-muted-foreground hover:text-foreground">
              See More
            </Link>
          </div>
          <AnimeGrid animeList={recent} />
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Action</h2>
            <Link href="/browse?genre=action" className="text-sm text-muted-foreground hover:text-foreground">
              See More
            </Link>
          </div>
          <AnimeGrid animeList={actionAnime} />
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Romance</h2>
            <Link href="/browse?genre=romance" className="text-sm text-muted-foreground hover:text-foreground">
              See More
            </Link>
          </div>
          <AnimeGrid animeList={romanceAnime} />
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Comedy</h2>
            <Link href="/browse?genre=comedy" className="text-sm text-muted-foreground hover:text-foreground">
              See More
            </Link>
          </div>
          <AnimeGrid animeList={comedyAnime} />
        </section>
      </div>
    </div>
  )
}
