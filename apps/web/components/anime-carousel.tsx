"use client"

import { useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { Anime } from "@/lib/types"
import { AnimeCard } from "@/components/anime-card"
import { Button } from "@/components/ui/button"

export function AnimeCarousel({ animeList }: { animeList: Anime[] }) {
  const scrollRef = useRef<HTMLDivElement>(null)

  function scroll(direction: "left" | "right") {
    if (!scrollRef.current) return
    const amount = scrollRef.current.clientWidth * 0.75
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    })
  }

  return (
    <div className="group relative">
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scroll-smooth pb-2 scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {animeList.map((anime) => (
          <div key={anime.id} className="w-[150px] shrink-0 sm:w-[170px] md:w-[180px]">
            <AnimeCard anime={anime} />
          </div>
        ))}
      </div>
      <Button
        variant="secondary"
        size="icon"
        className="absolute -left-3 top-1/2 z-10 hidden -translate-y-1/2 opacity-0 shadow-md transition-opacity group-hover:opacity-100 md:flex active:translate-y-0"
        onClick={() => scroll("left")}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <Button
        variant="secondary"
        size="icon"
        className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 opacity-0 shadow-md transition-opacity group-hover:opacity-100 md:flex active:translate-y-0"
        onClick={() => scroll("right")}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  )
}
