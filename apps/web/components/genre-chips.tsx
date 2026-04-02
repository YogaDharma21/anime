"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { GENRES } from "@/lib/data/anime"

export function GenreChips({ activeGenre }: { activeGenre?: string }) {
  const router = useRouter()
  const searchParams = useSearchParams()

  function handleClick(genreId: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (genreId === activeGenre) {
      params.delete("genre")
    } else {
      params.set("genre", genreId)
    }
    router.push(`/browse?${params.toString()}`)
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Badge
        variant={!activeGenre ? "default" : "outline"}
        className="cursor-pointer"
        onClick={() => router.push("/browse")}
      >
        All
      </Badge>
      {GENRES.map((genre) => (
        <Badge
          key={genre.id}
          variant={activeGenre === genre.id ? "default" : "outline"}
          className="cursor-pointer"
          onClick={() => handleClick(genre.id)}
        >
          {genre.name}
        </Badge>
      ))}
    </div>
  )
}
