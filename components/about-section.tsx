"use client"

import { Card, CardContent } from "@/components/ui/card"
import { ChefHat, Flame, Heart, Star, UtensilsCrossed } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function AboutSection() {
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

  const values = [
    {
      icon: ChefHat,
      title: "45+ Yıllık Tecrübe",
      description: "Nesillerden aktarılan ustalık ve bilgi birikimi",
    },
    {
      icon: Flame,
      title: "Geleneksel Pişirme",
      description: "Otantik mangal ve kömür ateşi ile pişirme",
    },
    {
      icon: Heart,
      title: "Taze Malzemeler",
      description: "Her gün özenle seçilmiş en kaliteli malzemeler",
    },
    {
      icon: Star,
      title: "Müşteri Memnuniyeti",
      description: "Binlerce mutlu müşterinin tercihi",
    },
  ]

  return (
    <section ref={sectionRef} id="about" className="py-24 bg-gradient-to-b from-background via-muted/30 to-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-4 hover:scale-105 transition-transform duration-300">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Hikayemiz
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-secondary to-transparent mx-auto mb-6 animate-pulse"></div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Nesilden nesile aktarılan geleneksel lezzet mirası
          </p>
        </div>

        {/* Founder Story */}
        <div className={`grid md:grid-cols-2 gap-12 items-center mb-24 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl group">
            <img
              src="/hakkında1.avif"
              alt="Mahmut Usta - İstanbul'un en iyi ciğercisi, 40 yıllık tecrübe, geleneksel ciğer ustası"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-2xl font-bold mb-2">Mahmut Usta</h3>
              <p className="text-white/80">45+ Yıllık Deneyim</p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <ChefHat className="h-8 w-8 text-primary" />
              <h3 className="text-4xl font-serif font-bold text-foreground">Mahmut Usta'nın Mirası</h3>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              1979 yılında temelleri Diyarbakır'ın köklü mutfak kültüründe atılan Ciğerci Mahmut, bugün İstanbul'un kalbinde, Fatih'te misafirlerine otantik bir lezzet deneyimi sunmaya devam ediyor.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Kurulduğumuz günden bu yana, ciğerin ve kebabın gerçek ustalığını koruyarak, geleneksel ocakbaşı kültürünü çağın ihtiyaçlarıyla harmanlıyoruz. Her yemek, restoranımızı hem yerli hem de ziyaretçiler için sevilen bir destinasyon haline getiren aynı özen ve dikkatle hazırlanıyor.
            </p>
            <div className="flex items-center gap-6 pt-4">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-primary">45+</p>
                    <p className="text-sm text-muted-foreground">Yıl Tecrübe</p>
                  </div>
              <div className="h-12 w-px bg-border"></div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">10K+</p>
                <p className="text-sm text-muted-foreground">Mutlu Müşteri</p>
              </div>
              <div className="h-12 w-px bg-border"></div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">50+</p>
                <p className="text-sm text-muted-foreground">Menü Çeşidi</p>
              </div>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className={`mb-24 transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h3 className="text-4xl font-serif font-bold text-center mb-12">Değerlerimiz</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg group">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-all duration-300">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="font-semibold text-lg mb-2">{value.title}</h4>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Traditional Cooking */}
        <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="space-y-6 order-2 md:order-1">
            <div className="flex items-center gap-3 mb-4">
              <UtensilsCrossed className="h-8 w-8 text-primary" />
              <h3 className="text-4xl font-serif font-bold text-foreground">Geleneksel Pişirme Yöntemleri</h3>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Gerçek İstanbul mutfağını tanımlayan o otantik dumanlı lezzeti elde etmek için sadece geleneksel mangal
              kullanıyoruz. Ciğerimiz her gün taze temin ediliyor ve nesillerden beri aktarılan zamana meydan okuyan
              tariflerle hazırlanıyor.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Her malzeme özenle seçiliyor, her baharat karışımı elle hazırlanıyor ve her yemek mükemmelliğe kadar
              ızgara ediliyor. Bu sadece yemek değil—geleneksel mutfak mirasının bir kutlaması.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-3">
                <Star className="h-5 w-5 text-primary fill-primary" />
                <span className="text-sm">100% Doğal Malzemeler</span>
              </div>
              <div className="flex items-center gap-3">
                <Star className="h-5 w-5 text-primary fill-primary" />
                <span className="text-sm">Geleneksel Tarifler</span>
              </div>
              <div className="flex items-center gap-3">
                <Star className="h-5 w-5 text-primary fill-primary" />
                <span className="text-sm">El Yapımı Hazırlık</span>
              </div>
              <div className="flex items-center gap-3">
                <Star className="h-5 w-5 text-primary fill-primary" />
                <span className="text-sm">Mangal Ateşi</span>
              </div>
            </div>
          </div>
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl group order-1 md:order-2">
            <img
              src="/dıskapakservis.png"
              alt="Geleneksel mangal pişirme - Ciğerci Mahmut İstanbul Fatih'te kömür ateşinde ciğer ve kebap pişirme"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-2xl font-bold mb-2">Geleneksel Mangal</h3>
              <p className="text-white/80">Kömür ateşinde pişirme</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
