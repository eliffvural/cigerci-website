"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Phone, MapPin } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function CallToAction() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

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

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-background via-muted/50 to-background text-foreground relative overflow-hidden border-y border-border/50"
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div
        className={`container mx-auto px-4 relative z-10 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 hover:scale-105 transition-transform duration-300">
            Lezzet Dolu Bir Deneyim İçin Bizi Ziyaret Edin
          </h2>
          <p className="text-lg md:text-xl mb-10 text-muted-foreground leading-relaxed">
            Mahmut Usta'nın eşsiz lezzetlerini tatmak için hemen rezervasyon yapın veya bizi arayın
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-10">
            <Button
              asChild
              size="lg"
              className="relative bg-primary hover:bg-primary/90 text-primary-foreground text-base px-8 py-6 shadow-premium-lg hover:shadow-premium transition-all duration-500 hover:scale-110 group overflow-hidden"
            >
              <Link href="/contact">
                <MapPin className="mr-2 w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                <span className="relative z-10">Rezervasyon Yap</span>
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="relative bg-background/50 backdrop-blur-sm border-2 border-primary text-foreground hover:bg-primary hover:text-primary-foreground text-base px-8 py-6 shadow-premium-lg hover:shadow-premium transition-all duration-500 hover:scale-110 group overflow-hidden"
            >
              <a href="tel:+902125881726">
                <Phone className="mr-2 w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                <span className="relative z-10">Hemen Ara</span>
              </a>
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { value: "45+", label: "Yıllık Tecrübe" },
              { value: "10K+", label: "Mutlu Müşteri" },
              { value: "50+", label: "Menü Çeşidi" },
            ].map((stat, index) => (
              <div
                key={index}
                className={`transition-all duration-700 hover:scale-110 cursor-default ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${(index + 1) * 200}ms` }}
              >
                <p className="text-4xl font-bold mb-2 bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-muted-foreground text-base">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
