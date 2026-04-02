import Image from "next/image"
import { Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { Anime } from "@/lib/data/anime"

export function AnimeCard({ anime }: { anime: Anime }) {
  return (
    <div className="group relative w-[180px] shrink-0 cursor-pointer overflow-hidden rounded-3xl bg-card shadow-md ring-1 ring-foreground/5 transition-all hover:-translate-y-1 hover:shadow-lg dark:ring-foreground/10">
      <div className="relative aspect-[2/3] overflow-hidden">
        <Image
          src={anime.coverImage}
          alt={anime.englishTitle}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="180px"
        />
        <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-black/70 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm">
          <Star className="size-3 fill-yellow-400 text-yellow-400" />
          {anime.rating}
        </div>
      </div>
      <div className="p-3">
        <h3 className="truncate text-sm font-medium">{anime.englishTitle}</h3>
        <div className="mt-1.5 flex items-center gap-2">
          <Badge variant="secondary" className="text-[10px]">
            {anime.genres[0]}
          </Badge>
          <span className="text-xs text-muted-foreground">{anime.year}</span>
        </div>
      </div>
    </div>
  )
}
