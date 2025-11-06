"use client"

import { Flame, Clock, Award, Users } from "lucide-react"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"

const features = [
  {
    icon: Flame,
    title: "Mangal Ustalığı",
    description: "Her yemek, geleneksel mangalda özenle közlenir. 40 yılı aşkın tecrübemizle, her bir parça etin mükemmel pişmesini sağlıyoruz.",
  },
  {
    icon: Clock,
    title: "40 Yıllık Tecrübe",
    description: "Mahmut Usta'nın yıllara dayanan bilgi birikimi ve ustalığı, her tabağa lezzet katıyor. Geleneksel yöntemlerle modern sunum.",
  },
  {
    icon: Award,
    title: "Taze Malzeme",
    description: "Günlük temin edilen en kaliteli et ve malzemeler. Tazelik ve kalite bizim önceliğimiz. Her gün taze, her gün lezzetli.",
  },
  {
    icon: Users,
    title: "Aile Ortamı",
    description: "Sıcak ve samimi bir atmosferde hizmet. Müşterilerimiz bizim için sadece müşteri değil, ailemizin bir parçası.",
  },
]

export function WhyChooseUs() {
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
    <section ref={sectionRef} className="py-24 bg-gradient-to-b from-background via-muted/20 to-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          {/* Sol Taraf - Resim */}
          <div className="relative">
            <div className="relative h-[500px] md:h-[600px] rounded-2xl overflow-hidden shadow-2xl group">
              <img
                src="/dıskapakservis.png"
                alt="Ciğerci Mahmut - İstanbul Fatih Haseki'de geleneksel ciğer ve kebap hazırlama, mangal pişirme"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/40" />
            </div>
          </div>

          {/* Sağ Taraf - Yazılar ve Logo */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4">
                  <span className="bg-linear-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                    Neden Ciğerci Mahmut?
                  </span>
                </h2>
                <div className="w-24 h-1 bg-linear-to-r from-primary via-accent to-primary mx-auto md:mx-0"></div>
              </div>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                1979 yılından beri Diyarbakır usulü ciğer ve kebap yapıyoruz. Geleneksel lezzetlerimizi en kaliteli malzemelerle, 
                ustalıkla hazırlıyoruz. Her yemeğimizde 40 yıllık tecrübemizi, sevgi ve özeni bulacaksınız.
              </p>
              
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                İstanbul'un en iyi ciğercisi olma yolunda, müşteri memnuniyetini her zaman ön planda tutuyoruz. 
                Sıcak atmosferimiz, lezzetli yemeklerimiz ve samimi hizmetimizle sizleri ağırlamaktan mutluluk duyuyoruz.
              </p>
            </div>

            {/* Özellikler */}
            <div className="grid sm:grid-cols-2 gap-6 pt-8">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <div
                    key={index}
                    className={`group p-6 rounded-xl bg-card border-2 border-border hover:border-primary transition-all duration-300 hover:shadow-lg ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-all">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-serif font-bold mb-2 group-hover:text-primary transition-colors">
                          {feature.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Logo */}
            <div className="pt-8 flex justify-center lg:justify-start">
              <div className="relative h-24 w-48">
                <Image
                  src="/cigercilogo2.png"
                  alt="Ciğerci Mahmut Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
