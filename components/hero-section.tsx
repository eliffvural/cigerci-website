"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)

  useEffect(() => {
    // Video yüklendiğinde otomatik oynatmayı dene
    if (videoRef.current && isVideoLoaded) {
      videoRef.current.play().catch((error) => {
        // Otomatik oynatma başarısız olursa (tarayıcı politikası), sessiz oynatmayı dene
        if (videoRef.current) {
          videoRef.current.muted = true
          videoRef.current.play().catch(() => {
            // Sessiz oynatma da başarısız olursa, kullanıcı manuel başlatabilir
            console.log("Video otomatik oynatılamadı, kullanıcı manuel başlatabilir")
          })
        }
      })
    }
  }, [isVideoLoaded])

  return (
    <section id="home" className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background - Tam Ekran */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          autoPlay
          playsInline
          muted
          loop
          preload="auto"
          aria-label="Ciğerci Mahmut - İstanbul'un en iyi ciğercisi video arka plan"
          onLoadedData={() => setIsVideoLoaded(true)}
          onError={(e) => {
            console.error("Video yükleme hatası:", e)
          }}
        >
          <source src="/videos/cigercimahmutvideo2.MP4" type="video/mp4" />
          Tarayıcınız video oynatmayı desteklemiyor.
        </video>
        {/* Overlay - İçeriği okunabilir yapmak için */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* İçerik */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 w-full">
        <div className="max-w-2xl animate-in fade-in slide-in-from-left-8 duration-1000 delay-300">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-5 text-balance tracking-tight leading-tight">
            Lezzetin Gerçek Adresi
            <br />
            <span className="bg-gradient-to-r from-secondary via-accent to-secondary bg-clip-text text-transparent">
              Ciğerci Mahmut - İstanbul'un En İyi Ciğercisi
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/90 mb-6 leading-relaxed text-balance">
            İstanbul Fatih Haseki'de geleneksel Diyarbakır usulü ciğer ve Adana kebabı. Yılların deneyimi ve tutkuyla hazırlanan enfes ciğer ve kebap çeşitlerimizle İstanbul'un kalbinde sizi bekliyoruz. İstanbul'un en iyi ciğercisi.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700">
            <Button
              asChild
              size="lg"
              className="relative bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] hover:bg-[position:100%_0] text-primary-foreground text-base px-8 py-6 shadow-premium hover:shadow-premium-lg transition-all duration-500 hover:scale-105 group overflow-hidden"
            >
              <Link href="/menu">
                <span className="relative z-10">Menüyü İncele</span>
                <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="relative bg-white/10 backdrop-blur-sm border-2 border-secondary text-white hover:bg-secondary hover:text-secondary-foreground text-base px-8 py-6 shadow-premium hover:shadow-premium-lg transition-all duration-500 hover:scale-105 group overflow-hidden"
            >
              <Link href="/contact">
                <span className="relative z-10">Rezervasyon Yap</span>
                <div className="absolute inset-0 bg-gradient-to-r from-secondary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
