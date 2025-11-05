"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0)
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    "/grilled-liver-skewers-on-charcoal.jpg",
    "/adana-kebab-on-skewers.jpg",
    "/mixed-turkish-grill-platter.jpg",
    "/turkish-grill-restaurant-interior-with-warm-lighti.jpg",
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        {slides.map((slide, index) => (
          <div
            key={slide}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
            style={{ transform: `translateY(${scrollY * 0.3}px)` }}
          >
            <img
              src={slide || "/placeholder.svg"}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover scale-110"
              loading={index === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all duration-300 group"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6 text-white group-hover:scale-110 transition-transform" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all duration-300 group"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6 text-white group-hover:scale-110 transition-transform" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-secondary w-8" : "bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl animate-in fade-in slide-in-from-left-8 duration-1000 delay-300">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-5 text-balance tracking-tight leading-tight">
            Lezzetin Gerçek Adresi
            <br />
            <span className="bg-gradient-to-r from-secondary via-accent to-secondary bg-clip-text text-transparent">
              Ciğerci Mahmut
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/90 mb-6 leading-relaxed text-balance">
            Yılların deneyimi ve tutkuyla hazırlanan enfes ciğer ve kebap çeşitlerimizle İstanbul'un kalbinde sizi
            bekliyoruz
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
