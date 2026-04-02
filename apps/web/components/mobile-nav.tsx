"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Menu, Home, Compass, Search, User, Clock, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { SearchBar } from "@/components/search-bar"

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  function handleNavigate(path: string) {
    router.push(path)
    setOpen(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon-sm" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </Button>
        }
      />
      <SheetContent side="left" className="w-72">
        <SheetHeader>
          <SheetTitle className="text-left">AniStream</SheetTitle>
        </SheetHeader>
        <div className="mt-4 px-1">
          <SearchBar onSearch={() => setOpen(false)} />
        </div>
        <Separator className="my-4" />
        <nav className="flex flex-col gap-1">
          <Button variant="ghost" className="justify-start" onClick={() => handleNavigate("/")}>
            <Home className="mr-2 h-4 w-4" />
            Home
          </Button>
          <Button variant="ghost" className="justify-start" onClick={() => handleNavigate("/browse")}>
            <Compass className="mr-2 h-4 w-4" />
            Browse
          </Button>
          <Button variant="ghost" className="justify-start" onClick={() => handleNavigate("/search")}>
            <Search className="mr-2 h-4 w-4" />
            Search
          </Button>
        </nav>
        <Separator className="my-4" />
        <nav className="flex flex-col gap-1">
          <Button variant="ghost" className="justify-start" onClick={() => handleNavigate("/profile")}>
            <User className="mr-2 h-4 w-4" />
            Profile
          </Button>
          <Button variant="ghost" className="justify-start" onClick={() => handleNavigate("/history")}>
            <Clock className="mr-2 h-4 w-4" />
            Watch History
          </Button>
          <Button variant="ghost" className="justify-start" onClick={() => handleNavigate("/watchlist")}>
            <Heart className="mr-2 h-4 w-4" />
            Watchlist
          </Button>
        </nav>
        <Separator className="my-4" />
        <nav className="flex flex-col gap-2">
          <Button onClick={() => handleNavigate("/login")} variant="outline">
            Login
          </Button>
          <Button onClick={() => handleNavigate("/signup")}>Sign Up</Button>
        </nav>
      </SheetContent>
    </Sheet>
  )
}
