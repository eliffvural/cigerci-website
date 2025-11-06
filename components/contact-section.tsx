"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Award, ChefHat, Clock, Facebook, Instagram, Mail, MapPin, Phone, Twitter, Users } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function ContactSection() {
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
    <section ref={sectionRef} id="contact" className="py-24 bg-gradient-to-b from-background via-muted/30 to-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-4 hover:scale-105 transition-transform duration-300">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Bize Ulaşın
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-secondary to-transparent mx-auto mb-6 animate-pulse"></div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Sorularınız, önerileriniz veya rezervasyon için bizimle iletişime geçin
          </p>
        </div>

        {/* Featured Image */}
        <div className={`max-w-4xl mx-auto mb-16 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="/dıskapakservis.png"
              alt="Ciğerci Mahmut İstanbul Fatih Haseki - Geleneksel ciğer ve kebap hazırlama, et pişirme ve servis"
              className="w-full h-full object-cover"
              loading="lazy"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.src = "/placeholder.jpg"
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-transparent to-black/40" />
          </div>
        </div>

        {/* Stats Cards */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <ChefHat className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">45+</p>
                  <p className="text-sm text-muted-foreground">Yıllık Tecrübe</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">10K+</p>
                  <p className="text-sm text-muted-foreground">Mutlu Müşteri</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <Award className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">50+</p>
                  <p className="text-sm text-muted-foreground">Menü Çeşidi</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto mb-16">
          {/* Contact Info */}
          <div className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-7 w-7 text-primary" />
                  </div>
                <h3 className="font-semibold text-lg mb-2">Adres</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                      Haseki Sultan, Dr. Adnan Adıvar Cd. No:12
                      <br />
                      Fatih/İstanbul
                    </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-7 w-7 text-primary" />
                  </div>
                <h3 className="font-semibold text-lg mb-2">Telefon</h3>
                <p className="text-muted-foreground mb-3">(0212) 588 17 26</p>
                    <Button
                      asChild
                      variant="link"
                  size="sm"
                  className="text-primary hover:text-accent"
                    >
                      <a href="tel:+902125881726">Hemen Ara</a>
                    </Button>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-7 w-7 text-primary" />
                  </div>
                <h3 className="font-semibold text-lg mb-2">E-posta</h3>
                <p className="text-muted-foreground text-sm mb-3">info@cigercimahmutistanbul.com</p>
                    <Button
                      asChild
                      variant="link"
                  size="sm"
                  className="text-primary hover:text-accent"
                    >
                      <a href="mailto:info@cigercimahmutistanbul.com">E-posta Gönder</a>
                    </Button>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-7 w-7 text-primary" />
                  </div>
                <h3 className="font-semibold text-lg mb-2">Çalışma Saatleri</h3>
                <div className="space-y-1 text-muted-foreground text-sm">
                  <p>Pazartesi - Pazar</p>
                  <p className="font-semibold text-primary">11:00 - 23:00</p>
                  <p className="text-xs">Haftanın her günü açık</p>
                </div>
              </CardContent>
            </Card>
          </div>

            {/* Social Media */}
          <div className={`text-center mb-16 transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <h3 className="font-semibold text-xl mb-6">Bizi Takip Edin</h3>
            <div className="flex justify-center gap-4">
                <Button
                  size="icon"
                  variant="outline"
                className="rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 h-12 w-12"
                  asChild
                >
                  <a href="#" target="_blank" rel="noopener noreferrer">
                  <Facebook className="h-6 w-6" />
                  </a>
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                className="rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 h-12 w-12"
                  asChild
                >
                  <a href="#" target="_blank" rel="noopener noreferrer">
                  <Instagram className="h-6 w-6" />
                  </a>
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                className="rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 h-12 w-12"
                  asChild
                >
                  <a href="#" target="_blank" rel="noopener noreferrer">
                  <Twitter className="h-6 w-6" />
                  </a>
                </Button>
            </div>
          </div>

          {/* Video Section - Bottom */}
          <div className={`transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <h3 className="text-3xl font-serif font-bold text-center mb-8">Mekanımızı Keşfedin</h3>
            <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-xl">
              <video
                className="w-full h-full object-cover"
                controls
                playsInline
                preload="metadata"
                poster="/dısmekan.png"
              >
                <source src="/videos/cigercimahmutvideo.MP4" type="video/mp4" />
                Tarayıcınız video oynatmayı desteklemiyor.
              </video>
                    </div>
          </div>
        </div>

        {/* Map */}
        <div className={`max-w-6xl mx-auto transition-all duration-1000 delay-800 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h3 className="text-3xl font-serif font-bold text-center mb-8">Konumumuz</h3>
          <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl border-2 border-primary/20">
            <iframe
              src="https://www.google.com/maps?q=Haseki+Sultan,+Dr.+Adnan+Adıvar+Cd.+No:12,+Fatih,+İstanbul&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ciğerci Mahmut Konumu"
            />
          </div>
          <p className="text-center text-sm text-muted-foreground mt-4">
            <a 
              href="https://www.google.com/maps/dir/?api=1&destination=Haseki+Sultan,+Dr.+Adnan+Adıvar+Cd.+No:12,+Fatih,+İstanbul"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-accent transition-colors"
            >
              Yol tarifi almak için tıklayın
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
