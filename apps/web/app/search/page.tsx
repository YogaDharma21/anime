"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { AnimeGrid } from "@/components/anime-grid"
import { SearchBar } from "@/components/search-bar"
import { searchAnime } from "@/lib/data/anime"

function SearchContent() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") ?? ""
  const results = query ? searchAnime(query) : []

  return (
    <>
      <div className="mb-6 max-w-lg">
        <SearchBar />
      </div>

      {query && (
        <p className="mb-4 text-sm text-muted-foreground">
          {results.length} result{results.length !== 1 ? "s" : ""} for &quot;{query}&quot;
        </p>
      )}

      {query ? (
        <AnimeGrid animeList={results} />
      ) : (
        <div className="flex min-h-[300px] items-center justify-center">
          <p className="text-muted-foreground">Enter a search term to find anime</p>
        </div>
      )}
    </>
  )
}

export default function SearchPage() {
  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="mb-6 text-2xl font-bold">Search</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <SearchContent />
      </Suspense>
    </div>
  )
}
