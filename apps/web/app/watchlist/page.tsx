"use client"

import { useState } from "react"
import Link from "next/link"
import { Trash2, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getAnimeById, DUMMY_WATCHLIST } from "@/lib/data/anime"
import type { Anime } from "@/lib/types"

export default function WatchlistPage() {
  const [watchlistIds, setWatchlistIds] = useState<string[]>(DUMMY_WATCHLIST)
  const watchlist: Anime[] = watchlistIds
    .map((id) => getAnimeById(id))
    .filter((a): a is Anime => a !== undefined)

  function removeItem(id: string) {
    setWatchlistIds((prev) => prev.filter((i) => i !== id))
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="mb-6 text-2xl font-bold">My Watchlist</h1>

      {watchlist.length === 0 ? (
        <div className="flex min-h-[300px] items-center justify-center">
          <p className="text-muted-foreground">
            Your watchlist is empty. Browse anime to add some!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {watchlist.map((anime) => (
            <Card key={anime.id} className="overflow-hidden p-0">
              <CardContent className="flex gap-4 p-4">
                <Link href={`/anime/${anime.id}`} className="shrink-0">
                  <img
                    src={anime.coverImage}
                    alt={anime.englishTitle}
                    className="h-[140px] w-[100px] rounded-md object-cover"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link href={`/anime/${anime.id}`}>
                    <p className="line-clamp-2 font-medium hover:underline">{anime.englishTitle}</p>
                  </Link>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {anime.year} · {anime.type} · {anime.episodeCount} eps
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {anime.genres.slice(0, 2).map((g) => (
                      <Badge key={g} variant="secondary" className="text-[10px]">
                        {g}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-3 flex gap-2">
                    <Link href={`/watch/${anime.id}/1`}>
                      <Button size="sm">
                        <Play className="mr-1.5 h-3 w-3" />
                        Watch
                      </Button>
                    </Link>
                    <Button variant="ghost" size="icon-sm" onClick={() => removeItem(anime.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
