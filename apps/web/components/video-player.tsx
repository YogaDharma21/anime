"use client"

import { useRef, useState, useEffect, useCallback } from "react"
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize, SkipBack, SkipForward } from "lucide-react"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"

interface VideoPlayerProps {
  src: string
  title: string
  onNext?: () => void
  onPrev?: () => void
  hasNext?: boolean
  hasPrev?: boolean
}

export function VideoPlayer({ src, title, onNext, onPrev, hasNext, hasPrev }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [muted, setMuted] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const controlsTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const hideControlsAfterDelay = useCallback(() => {
    if (controlsTimer.current) clearTimeout(controlsTimer.current)
    controlsTimer.current = setTimeout(() => {
      if (playing) setShowControls(false)
    }, 3000)
  }, [playing])

  useEffect(() => {
    hideControlsAfterDelay()
    return () => {
      if (controlsTimer.current) clearTimeout(controlsTimer.current)
    }
  }, [hideControlsAfterDelay])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    function onTimeUpdate() { setCurrentTime(video!.currentTime) }
    function onLoadedMetadata() { setDuration(video!.duration) }
    function onPlay() { setPlaying(true) }
    function onPause() { setPlaying(false) }
    function onEnded() { setPlaying(false) }

    video.addEventListener("timeupdate", onTimeUpdate)
    video.addEventListener("loadedmetadata", onLoadedMetadata)
    video.addEventListener("play", onPlay)
    video.addEventListener("pause", onPause)
    video.addEventListener("ended", onEnded)

    return () => {
      video.removeEventListener("timeupdate", onTimeUpdate)
      video.removeEventListener("loadedmetadata", onLoadedMetadata)
      video.removeEventListener("play", onPlay)
      video.removeEventListener("pause", onPause)
      video.removeEventListener("ended", onEnded)
    }
  }, [])

  function togglePlay() {
    const video = videoRef.current
    if (!video) return
    if (video.paused) video.play()
    else video.pause()
  }

  function seekTo(value: number | readonly number[]) {
    const v = Array.isArray(value) ? value[0] : value
    const video = videoRef.current
    if (!video || v === undefined) return
    video.currentTime = v
    setCurrentTime(v)
  }

  function changeVolume(value: number | readonly number[]) {
    const v = Array.isArray(value) ? value[0] : value
    const video = videoRef.current
    if (!video || v === undefined) return
    video.volume = v
    setVolume(v)
    setMuted(v === 0)
  }

  function toggleMute() {
    const video = videoRef.current
    if (!video) return
    video.muted = !muted
    setMuted(!muted)
  }

  function toggleFullscreen() {
    const el = containerRef.current
    if (!el) return
    if (!document.fullscreenElement) {
      el.requestFullscreen()
      setFullscreen(true)
    } else {
      document.exitFullscreen()
      setFullscreen(false)
    }
  }

  function formatTime(seconds: number) {
    if (isNaN(seconds)) return "0:00"
    const m = Math.floor(seconds / 60)
    const s = Math.floor(seconds % 60)
    return `${m}:${s.toString().padStart(2, "0")}`
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-black aspect-video"
      onMouseMove={() => { setShowControls(true); hideControlsAfterDelay() }}
      onMouseLeave={() => { if (playing) setShowControls(false) }}
    >
      <video
        ref={videoRef}
        src={src}
        className="w-full cursor-pointer"
        onClick={togglePlay}
        playsInline
      />

      {!playing && (
        <button
          onClick={togglePlay}
          className="absolute inset-0 flex items-center justify-center bg-black/30"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
            <Play className="h-8 w-8 fill-white text-white" />
          </div>
        </button>
      )}

      <div
        className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 transition-opacity sm:p-4 ${showControls ? "opacity-100" : "opacity-0"}`}
      >
        <p className="mb-2 text-sm font-medium text-white sm:text-base">{title}</p>

        <Slider
          value={[currentTime]}
          max={duration || 100}
          step={1}
          onValueChange={seekTo}
          className="mb-2"
        />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 sm:gap-2">
            {hasPrev ? (
              <Button variant="ghost" size="icon-sm" onClick={onPrev} className="text-white hover:bg-white/20">
                <SkipBack className="h-4 w-4" />
              </Button>
            ) : null}
            <Button variant="ghost" size="icon-sm" onClick={togglePlay} className="text-white hover:bg-white/20">
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
            {hasNext ? (
              <Button variant="ghost" size="icon-sm" onClick={onNext} className="text-white hover:bg-white/20">
                <SkipForward className="h-4 w-4" />
              </Button>
            ) : null}
            <span className="ml-2 text-xs text-white/80">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <Button variant="ghost" size="icon-sm" onClick={toggleMute} className="text-white hover:bg-white/20">
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </Button>
            <Slider
              value={[muted ? 0 : volume]}
              max={1}
              step={0.05}
              onValueChange={changeVolume}
              className="w-20"
            />
            <Button variant="ghost" size="icon-sm" onClick={toggleFullscreen} className="text-white hover:bg-white/20">
              {fullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
