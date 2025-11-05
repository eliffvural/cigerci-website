"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, ChefHat, Pause, Play, Users } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function GalleryFull() {
  const [playingVideo, setPlayingVideo] = useState<number | null>(null)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const videos = [
    {
      id: 1,
      title: "Mekanımızı Keşfedin",
      description: "Ciğerci Mahmut'un sıcak atmosferi ve İstanbul'un en iyi ciğer mekanını görün. Geleneksel lezzetlerimizi sunduğumuz mekanımızı ziyaret edin.",
      thumbnail: "/grilled-liver-skewers-on-charcoal.jpg",
      videoSrc: "/videos/cigercimahmutvideo.MP4",
      category: "Mekan",
    },
    {
      id: 2,
      title: "Et Hazırlama Süreci",
      description: "Özenle seçilmiş etlerimizin doğrama ve hazırlanma süreci",
      thumbnail: "/grilled-liver-skewers-on-charcoal.jpg",
      videoSrc: "/videos/cigercimahmutvideo2.MP4",
      category: "Hazırlık",
    },
  ]

  const photos = [
    {
      src: "/mixed-turkish-grill-platter.jpg",
      title: "Karışık Türk Izgara Tabağı",
      description: "Çeşitli kebap ve ciğer çeşitlerimiz",
    },
    {
      src: "/turkish-kebab-varieties.jpg",
      title: "Kebap Çeşitleri",
      description: "Zengin kebap çeşitlerimiz",
    },
    {
      src: "/turkish-liver-dishes.jpg",
      title: "Ciğer Yemekleri",
      description: "Taze ciğer yemeklerimiz",
    },
    {
      src: "/adana-kebab-on-skewers.jpg",
      title: "Adana Kebabı",
      description: "Özel Adana kebabı",
    },
    {
      src: "/grilled-turkish-liver-ci-er-on-plate.jpg",
      title: "Izgara Ciğer",
      description: "Geleneksel pişirme yöntemi",
    },
    {
      src: "/turkish-baklava-with-pistachios.jpg",
      title: "Tatlı Çeşitleri",
      description: "Geleneksel Türk tatlıları",
    },
  ]

  const handlePlay = async (index: number) => {
    if (playingVideo !== null && playingVideo !== index) {
      const previousVideo = videoRefs.current[playingVideo]
      if (previousVideo) {
        previousVideo.pause()
        previousVideo.currentTime = 0
      }
    }

    setPlayingVideo(index)
    // Video element render edildikten sonra oynat
    setTimeout(async () => {
      const video = videoRefs.current[index]
      if (video) {
        try {
          video.load()
          await video.play()
        } catch (error) {
          console.error("Video oynatma hatası:", error)
        }
      }
    }, 100)
  }

  const handlePause = (index: number) => {
    setPlayingVideo(null)
    const video = videoRefs.current[index]
    if (video) {
      video.pause()
    }
  }

  return (
    <section ref={sectionRef} id="gallery" className="py-24 bg-gradient-to-b from-background via-muted/30 to-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-4 hover:scale-105 transition-transform duration-300">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Galeri
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-secondary to-transparent mx-auto mb-6 animate-pulse"></div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Lezzetlerimizin hazırlanış aşamalarını ve restoran atmosferimizi keşfedin
          </p>
        </div>

        {/* Stats */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
            <CardContent className="p-6 text-center">
              <ChefHat className="h-10 w-10 text-primary mx-auto mb-3" />
              <p className="text-3xl font-bold text-primary mb-1">45+</p>
              <p className="text-sm text-muted-foreground">Yıllık Tecrübe</p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
            <CardContent className="p-6 text-center">
              <Users className="h-10 w-10 text-primary mx-auto mb-3" />
              <p className="text-3xl font-bold text-primary mb-1">10K+</p>
              <p className="text-sm text-muted-foreground">Mutlu Müşteri</p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
            <CardContent className="p-6 text-center">
              <Calendar className="h-10 w-10 text-primary mx-auto mb-3" />
              <p className="text-3xl font-bold text-primary mb-1">365</p>
              <p className="text-sm text-muted-foreground">Gün Hizmet</p>
            </CardContent>
          </Card>
        </div>

        {/* Videos Section */}
        <div className={`mb-16 transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h3 className="text-4xl font-serif font-bold text-center mb-12">Video Galeri</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video, index) => (
              <div key={video.id} className="group">
                <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg overflow-hidden">
                  <CardContent className="p-0">
                    <div className="relative aspect-video bg-muted">
                      {playingVideo !== index ? (
                        <>
                          <img
                            src={video.thumbnail}
                            alt={video.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60 group-hover:from-black/70 group-hover:via-black/50 group-hover:to-black/70 transition-all duration-500" />
                          <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                            <Button
                              size="lg"
                              onClick={() => handlePlay(index)}
                              className="relative bg-gradient-to-br from-primary to-accent hover:from-accent hover:to-primary text-primary-foreground rounded-full w-20 h-20 p-0 shadow-premium-lg group-hover:scale-125 group-hover:rotate-90 transition-all duration-500 pulse-glow mb-4"
                            >
                              <Play
                                className="h-8 w-8 ml-1 group-hover:scale-110 transition-transform duration-300"
                                fill="currentColor"
                              />
                              <span className="absolute inset-0 rounded-full border-4 border-secondary animate-ping opacity-75" />
                            </Button>
                            <h4 className="text-white font-bold text-lg mb-2 group-hover:scale-105 transition-transform duration-300">
                              {video.title}
                            </h4>
                            <p className="text-white/80 text-sm text-center max-w-xs">{video.description}</p>
                          </div>
                        </>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-black relative">
                          <video
                            ref={(el) => (videoRefs.current[index] = el)}
                            controls
                            playsInline
                            preload="metadata"
                            onEnded={() => setPlayingVideo(null)}
                            onError={(e) => {
                              const video = e.target as HTMLVideoElement
                              const error = video.error
                              if (error) {
                                console.error("Video yükleme hatası:", {
                                  code: error.code,
                                  message: error.message,
                                  videoSrc: video.videoSrc || videoSrc,
                                  networkState: video.networkState
                                })
                              }
                            }}
                            className="w-full h-full"
                            poster={video.thumbnail}
                            style={{ maxWidth: '100%', height: 'auto' }}
                          >
                            <source src={video.videoSrc} type="video/mp4" />
                            Tarayıcınız video oynatmayı desteklemiyor.
                          </video>
                          <Button
                            size="icon"
                            variant="secondary"
                            onClick={() => handlePause(index)}
                            className="absolute top-4 right-4 rounded-full shadow-premium hover:scale-110 transition-all duration-300 z-10"
                          >
                            <Pause className="h-5 w-5" />
                          </Button>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-primary">{video.category}</span>
                      </div>
                      <h4 className="font-semibold text-lg">{video.title}</h4>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Photos Section */}
        <div className={`transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h3 className="text-4xl font-serif font-bold text-center mb-12">Fotoğraf Galeri</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((photo, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg overflow-hidden group">
                <CardContent className="p-0">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <h4 className="font-semibold text-lg mb-1">{photo.title}</h4>
                      <p className="text-sm text-white/80">{photo.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}


