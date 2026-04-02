"use client"

import Link from "next/link"
import { Trash2 } from "lucide-react"
import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { DUMMY_WATCH_HISTORY } from "@/lib/data/anime"
import type { WatchHistoryItem } from "@/lib/types"

function getTimeAgo(watchedAt: Date, now: number) {
  const seconds = Math.floor((now - watchedAt.getTime()) / 1000)
  if (seconds < 60) return "Just now"
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

export default function HistoryPage() {
  const [history, setHistory] = useState<WatchHistoryItem[]>(DUMMY_WATCH_HISTORY)
  // eslint-disable-next-line react-hooks/purity
  const now = useMemo(() => Date.now(), [])

  function removeItem(index: number) {
    setHistory((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="mb-6 text-2xl font-bold">Watch History</h1>

      {history.length === 0 ? (
        <div className="flex min-h-[300px] items-center justify-center">
          <p className="text-muted-foreground">No watch history yet. Start watching something!</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {history.map((item, index) => (
            <Card key={index}>
              <CardContent className="flex items-center gap-4 p-4">
                <Link href={`/watch/${item.animeId}/${item.episodeNumber}`} className="shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.animeCover}
                    alt={item.animeTitle}
                    className="h-20 w-32 rounded-md object-cover"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link href={`/anime/${item.animeId}`}>
                    <p className="truncate font-medium hover:underline">{item.animeTitle}</p>
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    Episode {item.episodeNumber}: {item.episodeTitle}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="h-1.5 w-32 rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">{item.progress}%</span>
                    <span className="text-xs text-muted-foreground">· {getTimeAgo(item.watchedAt, now)}</span>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Link href={`/watch/${item.animeId}/${item.episodeNumber}`}>
                    <Button size="sm">Resume</Button>
                  </Link>
                  <Button variant="ghost" size="icon-sm" onClick={() => removeItem(index)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
