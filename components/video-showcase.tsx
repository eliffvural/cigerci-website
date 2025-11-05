"use client"

import { Button } from "@/components/ui/button"
import { Pause, Play } from "lucide-react"
import { useEffect, useRef, useState } from "react"

interface VideoShowcaseProps {
  id: number
  title: string
  description: string
  thumbnail: string
  videoSrc: string
  theme?: "light" | "dark"
}

export function VideoShowcase({ id, title, description, thumbnail, videoSrc, theme = "dark" }: VideoShowcaseProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handlePlay = async () => {
    setIsPlaying(true)
    // Video element render edildikten sonra yükle
    setTimeout(async () => {
      if (videoRef.current) {
        try {
          // Video yüklenmeye başlasın
          videoRef.current.load()
          await videoRef.current.play()
        } catch (error) {
          console.error("Video oynatma hatası:", error)
          // Hata durumunda thumbnail'a geri dön
          setIsPlaying(false)
        }
      }
    }, 100)
  }

  const handlePause = () => {
    setIsPlaying(false)
    if (videoRef.current) {
      videoRef.current.pause()
    }
  }

  return (
    <section
      ref={sectionRef}
      className={`py-20 relative overflow-hidden ${theme === "dark" ? "bg-gradient-to-b from-background to-neutral-950" : "bg-gradient-to-b from-neutral-50 to-background"}`}
    >
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div
          className={`text-center mb-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className={`text-4xl md:text-5xl font-serif font-bold mb-4 hover:scale-105 transition-transform duration-300 ${theme === "dark" ? "text-white" : "text-neutral-900"}`}>
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              {title}
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-secondary to-transparent mx-auto mb-4 animate-pulse"></div>
          <p className={`text-lg md:text-xl max-w-3xl mx-auto leading-relaxed ${theme === "dark" ? "text-white/80" : "text-neutral-700"}`}>
            {description}
          </p>
        </div>

        <div
          className={`max-w-7xl mx-auto transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="relative aspect-video bg-muted rounded-3xl overflow-hidden shadow-2xl group">
            {!isPlaying ? (
              <>
                <img
                  src={thumbnail}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = "/placeholder.jpg"
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70 group-hover:from-black/80 group-hover:via-black/60 group-hover:to-black/80 transition-all duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button
                    size="lg"
                    onClick={handlePlay}
                    className="relative bg-gradient-to-br from-primary to-accent hover:from-accent hover:to-primary text-primary-foreground rounded-full w-32 h-32 p-0 shadow-2xl group-hover:scale-125 group-hover:rotate-90 transition-all duration-500 pulse-glow"
                  >
                    <Play
                      className="h-14 w-14 ml-2 group-hover:scale-110 transition-transform duration-300"
                      fill="currentColor"
                    />
                    <span className="absolute inset-0 rounded-full border-4 border-secondary animate-ping opacity-75" />
                  </Button>
                </div>
                <div className="absolute top-8 left-8 w-20 h-20 border-t-4 border-l-4 border-secondary rounded-tl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-8 right-8 w-20 h-20 border-b-4 border-r-4 border-secondary rounded-br-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </>
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-black relative">
                <video
                  ref={videoRef}
                  controls
                  playsInline
                  preload="metadata"
                  onEnded={() => setIsPlaying(false)}
                  onError={(e) => {
                    const video = e.target as HTMLVideoElement
                    const error = video.error
                    if (error) {
                      console.error("Video yükleme hatası:", {
                        code: error.code,
                        message: error.message,
                        videoSrc: videoSrc,
                        networkState: video.networkState,
                        readyState: video.readyState
                      })
                      // Hata durumunda thumbnail'a geri dön
                      setIsPlaying(false)
                    }
                  }}
                  onLoadedData={() => {
                    if (videoRef.current) {
                      videoRef.current.play().catch((error) => {
                        console.error("Auto-play hatası (normal, kullanıcı manuel play edebilir):", error)
                      })
                    }
                  }}
                  className="w-full h-full"
                  poster={thumbnail}
                  style={{ maxWidth: '100%', height: 'auto' }}
                >
                  <source src={videoSrc} type="video/mp4" />
                  Tarayıcınız video oynatmayı desteklemiyor.
                </video>
                <Button
                  size="icon"
                  variant="secondary"
                  onClick={handlePause}
                  className="absolute top-6 right-6 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 z-10"
                >
                  <Pause className="h-6 w-6" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

