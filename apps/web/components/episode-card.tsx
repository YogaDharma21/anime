"use client"

import Link from "next/link"
import { Play } from "lucide-react"
import type { Episode } from "@/lib/types"
import { cn } from "@/lib/utils"

interface EpisodeCardProps {
  episode: Episode
  animeId: string
  isActive?: boolean
}

export function EpisodeCard({ episode, animeId, isActive }: EpisodeCardProps) {
  return (
    <Link
      href={`/watch/${animeId}/${episode.number}`}
      className={cn(
        "flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-accent",
        isActive && "border-primary bg-accent"
      )}
    >
      <div className="relative shrink-0">
        <img
          src={episode.thumbnail}
          alt={episode.title}
          className="h-16 w-28 rounded-md object-cover sm:h-20 sm:w-36"
          loading="lazy"
        />
        <div className="absolute inset-0 flex items-center justify-center rounded-md bg-black/40 opacity-0 transition-opacity hover:opacity-100">
          <Play className="h-6 w-6 text-white" />
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground">Episode {episode.number}</p>
        <p className="truncate text-sm font-medium">{episode.title}</p>
        <p className="text-xs text-muted-foreground">{episode.duration}</p>
      </div>
    </Link>
  )
}
