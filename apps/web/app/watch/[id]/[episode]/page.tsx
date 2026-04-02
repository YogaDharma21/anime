import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { VideoPlayer } from "@/components/video-player"
import { EpisodeList } from "@/components/episode-list"
import { getAnimeById, getEpisodesByAnimeId, getEpisode } from "@/lib/data/anime"

export default async function WatchPage({ params }: { params: Promise<{ id: string; episode: string }> }) {
  const { id, episode: episodeParam } = await params
  const episodeNumber = parseInt(episodeParam, 10)
  const anime = getAnimeById(id)
  const episodes = getEpisodesByAnimeId(id)
  const episode = getEpisode(id, episodeNumber)

  if (!anime || !episode || isNaN(episodeNumber)) {
    notFound()
  }

  const currentIndex = episodes.findIndex((ep) => ep.number === episodeNumber)
  const prevEpisode = currentIndex > 0 ? episodes[currentIndex - 1] : undefined
  const nextEpisode = currentIndex < episodes.length - 1 ? episodes[currentIndex + 1] : undefined

  return (
    <div className="container mx-auto px-4 py-4">
      {/* Back link */}
      <Link href={`/anime/${id}`}>
        <Button variant="ghost" size="sm" className="mb-3">
          <ChevronLeft className="mr-1 h-4 w-4" />
          Back to {anime.englishTitle}
        </Button>
      </Link>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Player */}
        <div className="min-w-0 flex-1">
          <VideoPlayer
            src={episode.videoUrl}
            title={`Episode ${episode.number}: ${episode.title}`}
            hasNext={!!nextEpisode}
            hasPrev={!!prevEpisode}
          />
          <div className="mt-4">
            <h1 className="text-lg font-bold sm:text-xl">{anime.englishTitle}</h1>
            <p className="text-sm text-muted-foreground">
              Episode {episode.number}: {episode.title}
            </p>
          </div>

          {/* Navigation buttons */}
          <div className="mt-4 flex gap-3">
            {prevEpisode ? (
              <Link href={`/watch/${id}/${prevEpisode.number}`}>
                <Button variant="outline" size="sm">
                  Previous Episode
                </Button>
              </Link>
            ) : (
              <Button variant="outline" size="sm" disabled>
                Previous Episode
              </Button>
            )}
            {nextEpisode ? (
              <Link href={`/watch/${id}/${nextEpisode.number}`}>
                <Button size="sm">
                  Next Episode
                </Button>
              </Link>
            ) : (
              <Button size="sm" disabled>
                Next Episode
              </Button>
            )}
          </div>
        </div>

        {/* Episode sidebar */}
        <div className="w-full shrink-0 lg:w-[360px]">
          <h2 className="mb-3 text-lg font-semibold">Episodes</h2>
          <EpisodeList
            episodes={episodes}
            animeId={id}
            activeEpisode={episodeNumber}
          />
        </div>
      </div>
    </div>
  )
}
