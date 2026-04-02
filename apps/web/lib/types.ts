export interface Anime {
  id: string
  title: string
  englishTitle: string
  coverImage: string
  bannerImage: string
  synopsis: string
  genres: string[]
  rating: number
  year: number
  status: "airing" | "finished" | "upcoming"
  episodeCount: number
  type: "TV" | "Movie" | "OVA" | "ONA" | "Special"
  duration: string
  studio: string
  source: string
  season: string
}

export interface Episode {
  id: string
  animeId: string
  number: number
  title: string
  thumbnail: string
  duration: string
  videoUrl: string
}

export interface Genre {
  id: string
  name: string
}

export interface User {
  name: string
  email: string
  avatar: string
}

export interface WatchHistoryItem {
  animeId: string
  animeTitle: string
  animeCover: string
  episodeNumber: number
  episodeTitle: string
  progress: number
  watchedAt: Date
}

export interface ContinueWatchingItem {
  anime: Anime
  episode: Episode
  progress: number
}
