import Link from "next/link"
import { Mail, Clock, Heart, Play } from "lucide-react"
import { StatsCard } from "@/components/stats-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { DUMMY_USER, DUMMY_WATCH_HISTORY, DUMMY_WATCHLIST } from "@/lib/data/anime"

export default function ProfilePage() {
  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="mb-6 text-2xl font-bold">Profile</h1>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-1">
          <CardHeader className="items-center text-center">
            <Avatar className="mb-2 h-20 w-20">
              <AvatarImage src={DUMMY_USER.avatar} alt={DUMMY_USER.name} />
              <AvatarFallback className="text-2xl">{DUMMY_USER.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <CardTitle>{DUMMY_USER.name}</CardTitle>
            <CardDescription className="flex items-center gap-1">
              <Mail className="h-3 w-3" />
              {DUMMY_USER.email}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Separator className="mb-4" />
            <p className="text-sm text-muted-foreground">Anime enthusiast and binge-watcher.</p>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4 md:col-span-2">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <StatsCard
              label="Watched"
              value={DUMMY_WATCH_HISTORY.length}
              icon={<Play className="h-5 w-5" />}
            />
            <StatsCard
              label="In Watchlist"
              value={DUMMY_WATCHLIST.length}
              icon={<Heart className="h-5 w-5" />}
            />
            <StatsCard
              label="Hours Watched"
              value={42}
              icon={<Clock className="h-5 w-5" />}
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Links</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <Link href="/history">
                <Button variant="outline" className="w-full justify-start">
                  <Clock className="mr-2 h-4 w-4" />
                  Watch History
                </Button>
              </Link>
              <Link href="/watchlist">
                <Button variant="outline" className="w-full justify-start">
                  <Heart className="mr-2 h-4 w-4" />
                  My Watchlist
                </Button>
              </Link>
              <Link href="/browse">
                <Button variant="outline" className="w-full justify-start">
                  <Play className="mr-2 h-4 w-4" />
                  Browse Anime
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-3">
                {DUMMY_WATCH_HISTORY.slice(0, 3).map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <img
                      src={item.animeCover}
                      alt={item.animeTitle}
                      className="h-12 w-20 rounded object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{item.animeTitle}</p>
                      <p className="text-xs text-muted-foreground">
                        Episode {item.episodeNumber} · {item.progress}% watched
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
