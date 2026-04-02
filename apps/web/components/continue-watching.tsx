"use client"

import Link from "next/link"
import { Play } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { DUMMY_CONTINUE_WATCHING } from "@/lib/data/anime"

export function ContinueWatching() {
  return (
    <div className="flex gap-4 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
      {DUMMY_CONTINUE_WATCHING.map((item) => (
        <Link
          key={`${item.anime.id}-${item.episode.number}`}
          href={`/watch/${item.anime.id}/${item.episode.number}`}
          className="group w-[280px] shrink-0 sm:w-[320px]"
        >
          <Card className="overflow-hidden p-0">
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.episode.thumbnail}
                alt={item.episode.title}
                className="h-[150px] w-full object-cover sm:h-[180px]"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                  <Play className="h-5 w-5 fill-white text-white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30">
                <div
                  className="h-full bg-primary"
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>
            <CardContent className="p-3">
              <p className="truncate text-sm font-medium">{item.anime.englishTitle}</p>
              <p className="text-xs text-muted-foreground">
                Episode {item.episode.number} · {item.episode.title}
              </p>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}
