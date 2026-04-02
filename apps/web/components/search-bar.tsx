"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useDebounce } from "@/hooks/use-debounce"
import { searchAnime } from "@/lib/data/anime"

export function SearchBar({ onSearch }: { onSearch?: () => void }) {
  const [query, setQuery] = useState("")
  const [focused, setFocused] = useState(false)
  const debouncedQuery = useDebounce(query, 200)
  const router = useRouter()
  const containerRef = useRef<HTMLDivElement>(null)
  const results = debouncedQuery.length >= 2 ? searchAnime(debouncedQuery).slice(0, 5) : []

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`)
      setFocused(false)
      onSearch?.()
    }
  }

  function handleSelect(id: string) {
    router.push(`/anime/${id}`)
    setQuery("")
    setFocused(false)
    onSearch?.()
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            placeholder="Search anime..."
            className="pl-9"
          />
        </div>
      </form>
      {focused && results.length > 0 && (
        <div className="absolute top-full z-50 mt-1 w-full rounded-md border bg-popover p-1 shadow-md">
          {results.map((anime) => (
            <button
              key={anime.id}
              onClick={() => handleSelect(anime.id)}
              className="flex w-full items-center gap-3 rounded-sm px-3 py-2 text-left text-sm hover:bg-accent"
            >
              <img
                src={anime.coverImage}
                alt={anime.englishTitle}
                className="h-10 w-8 rounded object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{anime.englishTitle}</p>
                <p className="text-xs text-muted-foreground">
                  {anime.year} · {anime.type} · {anime.rating}
                </p>
              </div>
            </button>
          ))}
          <button
            onClick={handleSubmit}
            className="flex w-full items-center gap-2 rounded-sm px-3 py-2 text-left text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <Search className="h-4 w-4" />
            Search for &quot;{debouncedQuery}&quot;
          </button>
        </div>
      )}
    </div>
  )
}
