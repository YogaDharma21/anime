"use client"

import { useRouter } from "next/navigation"
import { Play } from "lucide-react"
import type { Anime } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function HeroBanner({ anime }: { anime: Anime }) {
  const router = useRouter()

  return (
    <div className="relative w-full overflow-hidden">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={anime.bannerImage}
          alt={anime.englishTitle}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>
      <div className="relative container mx-auto flex min-h-[280px] items-end px-4 pb-8 pt-20 sm:min-h-[360px] md:min-h-[420px]">
        <div className="max-w-lg">
          <Badge className="mb-3" variant="secondary">
            Featured
          </Badge>
          <h1 className="mb-2 text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">
            {anime.englishTitle}
          </h1>
          <p className="mb-1 text-sm text-muted-foreground">{anime.title}</p>
          <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span>{anime.year}</span>
            <span className="text-border">|</span>
            <span>{anime.type}</span>
            <span className="text-border">|</span>
            <span>{anime.episodeCount} eps</span>
            <span className="text-border">|</span>
            <span className="font-medium text-foreground">{anime.rating}</span>
          </div>
          <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">{anime.synopsis}</p>
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => router.push(`/watch/${anime.id}/1`)}>
              <Play className="mr-2 h-4 w-4" />
              Watch Now
            </Button>
            <Button variant="outline" onClick={() => router.push(`/anime/${anime.id}`)}>
              View Details
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
