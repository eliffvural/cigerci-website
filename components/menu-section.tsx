"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Beer, ChefHat, Cookie, Flame, Salad, Utensils } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const menuCategories = [
  {
    name: "Ciğer",
    icon: Flame,
    items: [
      {
        name: "Ciğer Porsiyon",
        description: "Soğan, domates ve biberle servis edilen közlenmiş ciğer",
        price: "180",
        image: "/grilled-turkish-liver-ci-er-on-plate.jpg",
      },
      {
        name: "Ciğer Dürüm",
        description: "Taze sebzeler ve lavaş ekmeği ile ciğer dürüm",
        price: "150",
        image: "/turkish-liver-wrap-durum.jpg",
      },
      {
        name: "Ciğer Şiş",
        description: "Geleneksel yöntemle pişirilmiş ciğer şiş",
        price: "170",
        image: "/grilled-liver-skewers-on-charcoal.jpg",
      },
    ],
  },
  {
    name: "Kebaplar",
    icon: ChefHat,
    items: [
      {
        name: "Adana Kebap",
        description: "Geleneksel baharatlarla hazırlanmış acılı kıyma kebap",
        price: "200",
        image: "/adana-kebab-on-skewer.jpg",
      },
      {
        name: "Urfa Kebap",
        description: "Mükemmel közlenmiş, hafif baharatlı kıyma kebap",
        price: "200",
        image: "/urfa-kebab-grilled.jpg",
      },
      {
        name: "Karışık Izgara",
        description: "Adana, Urfa ve ciğerden oluşan zengin karışık tabak",
        price: "280",
        image: "/mixed-turkish-grill-platter.jpg",
      },
      {
        name: "Türk Izgara Tabak",
        description: "Çeşitli kebap ve köfte çeşitlerinden oluşan nefis tabak",
        price: "250",
        image: "/mixed-turkish-grill.jpg",
      },
    ],
  },
  {
    name: "Mezeler",
    icon: Salad,
    items: [
      {
        name: "Çoban Salata",
        description: "Domates, salatalık ve biberle taze çoban salatası",
        price: "60",
        image: "/turkish-shepherd-salad-coban-salata.jpg",
      },
      {
        name: "Haydari",
        description: "Sarımsak, otlar ve zeytinyağı ile yoğurt mezesi",
        price: "50",
        image: "/haydari-turkish-yogurt-dip.jpg",
      },
    ],
  },
  {
    name: "Tatlılar",
    icon: Cookie,
    items: [
      {
        name: "Baklava",
        description: "Antep fıstığı ve bal ile geleneksel katmer tatlısı",
        price: "80",
        image: "/turkish-baklava-with-pistachios.jpg",
      },
      {
        name: "Künefe",
        description: "Tatlı şerbette ıslatılmış sıcak peynirli kadayıf",
        price: "90",
        image: "/kunefe-turkish-dessert.jpg",
      },
    ],
  },
  {
    name: "İçecekler",
    icon: Beer,
    items: [
      {
        name: "Ayran",
        description: "Geleneksel Türk yoğurt içeceği",
        price: "25",
        image: "/ayran-turkish-yogurt-drink.jpg",
      },
      {
        name: "Şalgam",
        description: "Fermente şalgam suyu, acılı veya acısız",
        price: "30",
        image: "/salgam-turkish-turnip-juice.jpg",
      },
    ],
  },
]

export function MenuSection() {
  const [visibleCategories, setVisibleCategories] = useState<Set<number>>(new Set())
  const [isVisible, setIsVisible] = useState(false)
  const categoryRefs = useRef<(HTMLDivElement | null)[]>([])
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

  useEffect(() => {
    const observers = categoryRefs.current.map((ref, index) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleCategories((prev) => new Set(prev).add(index))
          }
        },
        { threshold: 0.1 },
      )
      if (ref) observer.observe(ref)
      return observer
    })

    return () => observers.forEach((observer) => observer.disconnect())
  }, [])

  return (
    <section
      ref={sectionRef}
      id="menu"
      className="py-24 bg-linear-to-b from-background via-muted/30 to-background relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6 hover:scale-110 transition-transform duration-300">
            <Utensils className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-4 hover:scale-105 transition-transform duration-300">
            <span className="bg-linear-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Menümüz
            </span>
          </h2>
          <div className="w-24 h-1 bg-linear-to-r from-transparent via-secondary to-transparent mx-auto mb-6 animate-pulse"></div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Geleneksel yöntemlerle hazırlanan, en kaliteli malzemelerle sunulan otantik Türk lezzetleri
          </p>
        </div>

        {/* Menu Categories */}
        <div className="space-y-24">
          {menuCategories.map((category, idx) => {
            const Icon = category.icon
            const isVisible = visibleCategories.has(idx)

            return (
              <div
                key={category.name}
                ref={(el) => {
                  categoryRefs.current[idx] = el
                }}
                className={`relative transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              >
                {/* Category Header */}
                <div className="text-center mb-12">
                  <div className="inline-flex items-center gap-4 mb-4">
                    <div className="w-16 h-0.5 bg-linear-to-r from-transparent to-primary" />
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="w-16 h-0.5 bg-linear-to-l from-transparent to-primary" />
                  </div>
                  <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground">{category.name}</h3>
                </div>

                {/* Menu Items */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                  {category.items.map((item, itemIdx) => (
                    <Card
                      key={item.name}
                      className={`group overflow-hidden hover:shadow-2xl transition-all duration-500 border-2 hover:border-primary bg-card hover:-translate-y-2 ${
                        isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                      }`}
                      style={{ transitionDelay: `${itemIdx * 100}ms` }}
                    >
                      <CardContent className="p-0">
                        <div className="flex flex-col">
                          {/* Image */}
                          <div className="relative w-full h-64 overflow-hidden">
                            <img
                              src={item.image || "/placeholder.svg"}
                              alt={`${item.name} - ${item.description} | Ciğerci Mahmut İstanbul Fatih`}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                              loading="lazy"
                            />
                            <div className="absolute inset-0 bg-linear-to-br from-transparent via-transparent to-black/40 group-hover:to-black/60 transition-all duration-500" />
                            <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                              <Utensils className="w-6 h-6 text-white" />
                            </div>
                          </div>

                          {/* Content */}
                          <div className="p-6">
                            <div className="flex items-start justify-between mb-3">
                              <h4 className="text-2xl font-serif font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                                {item.name}
                              </h4>
                              <div className="flex items-baseline gap-1 ml-4">
                                <span className="text-3xl font-bold text-primary font-serif">{item.price}</span>
                                <span className="text-lg text-primary font-semibold">₺</span>
                              </div>
                            </div>
                            <p className="text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors duration-300">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Footer Note */}
        <div className={`text-center mt-20 pt-8 border-t border-border transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="inline-flex items-center gap-2 text-muted-foreground italic">
            <Flame className="w-5 h-5 text-primary" />
            <p>Tüm yemeklerimiz günlük taze malzemelerle hazırlanmaktadır</p>
          </div>
        </div>
      </div>
    </section>
  )
}
