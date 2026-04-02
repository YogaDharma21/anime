import Link from "next/link"
import { notFound } from "next/navigation"
import { Play, Star, Calendar, Tv, Clock, Building2, BookOpen, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { EpisodeList } from "@/components/episode-list"
import { AnimeGrid } from "@/components/anime-grid"
import { getAnimeById, getEpisodesByAnimeId, getRelatedAnime, GENRES } from "@/lib/data/anime"

export default async function AnimeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const anime = getAnimeById(id)

  if (!anime) {
    notFound()
  }

  const episodes = getEpisodesByAnimeId(id)
  const related = getRelatedAnime(id)
  const genreNames = anime.genres.map(
    (gId) => GENRES.find((genre) => genre.id === gId)?.name ?? gId
  )

  return (
    <div>
      {/* Banner */}
      <div className="relative h-[200px] w-full sm:h-[280px] md:h-[350px] -z-10">
        <img
          src={anime.bannerImage}
          alt={anime.englishTitle}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>

      <div className="container mx-auto -mt-24 px-4 pb-8">
        <div className="flex flex-col md:flex-row md:items-start md:gap-8">
          {/* Cover + title + actions */}
          <div className="flex shrink-0 flex-col items-center md:items-start">
            <img
              src={anime.coverImage}
              alt={anime.englishTitle}
              className="h-[250px] w-[180px] rounded-lg object-cover shadow-lg sm:h-[300px] sm:w-[210px]"
            />
            <div className="mt-4 w-[180px] sm:w-[210px]">
              <h1 className="text-xl font-bold text-center md:text-left leading-tight">{anime.englishTitle}</h1>
              <p className="text-sm text-muted-foreground text-center md:text-left mt-1">{anime.title}</p>
            </div>
            <div className="mt-4 w-[180px] sm:w-[210px]">
              <Link href={`/watch/${anime.id}/1`}>
                <Button className="w-full">
                  <Play className="mr-2 h-4 w-4" />
                  Watch Now
                </Button>
              </Link>
            </div>
          </div>

          {/* Info */}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="secondary" className="gap-1">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                {anime.rating}
              </Badge>
              <Badge variant="outline">{anime.type}</Badge>
              <Badge variant={anime.status === "airing" ? "default" : "outline"}>
                {anime.status}
              </Badge>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{anime.year}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Tv className="h-4 w-4" />
                <span>{anime.episodeCount} episodes</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{anime.duration}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Building2 className="h-4 w-4" />
                <span>{anime.studio}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <BookOpen className="h-4 w-4" />
                <span>{anime.source}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Layers className="h-4 w-4" />
                <span>{anime.season}</span>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {genreNames.map((name) => (
                <Badge key={name} variant="secondary">
                  {name}
                </Badge>
              ))}
            </div>

            <Separator className="my-4" />

            <div>
              <h2 className="mb-2 text-lg font-semibold">Synopsis</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{anime.synopsis}</p>
            </div>
          </div>
        </div>

        {/* Episodes */}
        {episodes.length > 0 && (
          <section className="mt-8">
            <h2 className="mb-4 text-xl font-bold">Episodes ({episodes.length})</h2>
            <EpisodeList episodes={episodes} animeId={anime.id} />
          </section>
        )}

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-8">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">Related Anime</h2>
              <Link href="/browse" className="text-sm text-muted-foreground hover:text-foreground">
                See More
              </Link>
            </div>
            <AnimeGrid animeList={related} />
          </section>
        )}
      </div>
    </div>
  )
}
