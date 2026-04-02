"use client"

import Link from "next/link"
import { Star } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Anime } from "@/lib/types"

export function AnimeCard({ anime }: { anime: Anime }) {
  return (
    <Link href={`/anime/${anime.id}`} className="group">
      <Card className="overflow-hidden p-0 transition-transform group-hover:scale-[1.02]">
        <div className="relative aspect-[3/4.2] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={anime.coverImage}
            alt={anime.englishTitle}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-3">
            <div className="mb-1 flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
              <span className="text-xs font-medium text-white">{anime.rating}</span>
            </div>
            <h3 className="line-clamp-2 text-sm font-semibold leading-tight text-white">
              {anime.englishTitle}
            </h3>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {anime.genres.slice(0, 2).map((g) => (
                <Badge key={g} variant="secondary" className="px-1.5 py-0 text-[10px]">
                  {g}
                </Badge>
              ))}
            </div>
          </div>
          <Badge className="absolute top-2 right-2 text-[10px]" variant={anime.status === "airing" ? "default" : "outline"}>
            {anime.type}
          </Badge>
        </div>
      </Card>
    </Link>
  )
}
