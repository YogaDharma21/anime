"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Search, User, Clock, Heart, Compass, Home } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { MobileNav } from "@/components/mobile-nav"
import { SearchBar } from "@/components/search-bar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Navbar() {
  const router = useRouter()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center gap-4 px-4">
        <div className="flex items-center gap-2 md:hidden">
          <MobileNav />
        </div>

        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight">AniStream</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <Home className="mr-1.5 h-4 w-4" />
              Home
            </Button>
          </Link>
          <Link href="/browse">
            <Button variant="ghost" size="sm">
              <Compass className="mr-1.5 h-4 w-4" />
              Browse
            </Button>
          </Link>
          <Link href="/search">
            <Button variant="ghost" size="sm">
              <Search className="mr-1.5 h-4 w-4" />
              Search
            </Button>
          </Link>
        </nav>

        <div className="mx-4 hidden max-w-md flex-1 md:block">
          <SearchBar />
        </div>

        <div className="flex flex-1 items-center justify-end gap-2">
          <ThemeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="ghost" size="icon-sm">
                  <User className="h-4 w-4" />
                </Button>
              }
            />
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={() => router.push("/profile")}>
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push("/history")}>
                <Clock className="mr-2 h-4 w-4" />
                Watch History
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push("/watchlist")}>
                <Heart className="mr-2 h-4 w-4" />
                Watchlist
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push("/login")}>
                Login
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push("/signup")}>
                Sign Up
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="hidden items-center gap-2 md:flex">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Login
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">Sign Up</Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
