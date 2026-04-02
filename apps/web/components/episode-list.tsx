"use client"

import type { Episode } from "@/lib/types"
import { EpisodeCard } from "@/components/episode-card"
import { ScrollArea } from "@/components/ui/scroll-area"

interface EpisodeListProps {
  episodes: Episode[]
  animeId: string
  activeEpisode?: number
}

export function EpisodeList({ episodes, animeId, activeEpisode }: EpisodeListProps) {
  return (
    <ScrollArea className="h-[400px] rounded-lg border lg:h-[600px]">
      <div className="flex flex-col gap-1 p-2">
        {episodes.map((episode) => (
          <EpisodeCard
            key={episode.id}
            episode={episode}
            animeId={animeId}
            isActive={episode.number === activeEpisode}
          />
        ))}
      </div>
    </ScrollArea>
  )
}
