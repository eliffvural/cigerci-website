"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useEffect, useRef, useState } from "react"

const dishes = [
  {
    name: "Ciğer Şiş",
    description: "Taze dana ciğeri, özel baharatlarla marine edilip közde pişirilir",
    image: "/grilled-liver-skewers-on-charcoal.jpg",
    price: "₺180",
  },
  {
    name: "Adana Kebap",
    description: "El yapımı, acılı kıyma kebap, közde mükemmel pişirilir",
    image: "/adana-kebab-on-skewers.jpg",
    price: "₺200",
  },
  {
    name: "Karışık Izgara",
    description: "Ciğer, kebap, köfte ve tavuk şiş karışımı",
    image: "/mixed-turkish-grill-platter.jpg",
    price: "₺350",
  },
]

export function FeaturedDishes() {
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
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-background to-muted relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div
          className={`text-center mb-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-3 hover:scale-105 transition-transform duration-300">
            Öne Çıkan Lezzetler
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-secondary to-transparent mx-auto mb-4 animate-pulse"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Mangalın sıcaklığında, ustanın elinde şekillenen eşsiz tatlar
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {dishes.map((dish, index) => (
            <Card
              key={index}
              className={`group overflow-hidden border-2 hover:border-primary transition-all duration-500 hover:shadow-premium-lg hover:-translate-y-3 cursor-pointer ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={dish.image || "/placeholder.svg"}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <CardContent className="p-6 relative">
                <h3 className="text-xl font-serif font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {dish.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3 group-hover:text-foreground transition-colors duration-300">
                  {dish.description}
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-border/50">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Fiyat</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-bold text-primary font-serif">{dish.price}</span>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
