"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Award, Calendar, ChefHat, Clock, Facebook, Instagram, Mail, MapPin, Phone, Twitter, Users } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { toast } from "sonner"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    guests: "",
    message: "",
  })
  const [activeTab, setActiveTab] = useState<"contact" | "reservation">("contact")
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.")
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      guests: "",
      message: "",
    })
  }

  const handleReservation = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("Rezervasyon talebiniz alındı! Doğrulama için size ulaşacağız.")
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      guests: "",
      message: "",
    })
  }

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

        {/* Stats Cards */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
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
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto mb-16">
          {/* Contact Info */}
          <div className={`space-y-6 transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl mb-2">Adres</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Haseki Sultan, Dr. Adnan Adıvar Cd. No:12
                      <br />
                      Fatih/İstanbul
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl mb-2">Telefon</h3>
                    <p className="text-muted-foreground">(0212) 588 17 26</p>
                    <Button
                      asChild
                      variant="link"
                      className="mt-2 px-0 text-primary hover:text-accent"
                    >
                      <a href="tel:+902125881726">Hemen Ara</a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl mb-2">E-posta</h3>
                    <p className="text-muted-foreground">info@cigercimahmut.com</p>
                    <Button
                      asChild
                      variant="link"
                      className="mt-2 px-0 text-primary hover:text-accent"
                    >
                      <a href="mailto:info@cigercimahmut.com">E-posta Gönder</a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl mb-2">Çalışma Saatleri</h3>
                    <div className="space-y-1 text-muted-foreground">
                      <p>Pazartesi - Pazar: 11:00 - 23:00</p>
                      <p className="text-sm">Haftanın her günü açık</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Social Media */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Bizi Takip Edin</h3>
              <div className="flex gap-3">
                <Button
                  size="icon"
                  variant="outline"
                  className="rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  asChild
                >
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <Facebook className="h-5 w-5" />
                  </a>
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className="rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  asChild
                >
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <Instagram className="h-5 w-5" />
                  </a>
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className="rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  asChild
                >
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <Twitter className="h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className={`transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            <Card className="border-2 shadow-xl">
              <CardContent className="p-8">
                {/* Tabs */}
                <div className="flex gap-2 mb-6 p-1 bg-muted rounded-lg">
                  <button
                    onClick={() => setActiveTab("contact")}
                    className={`flex-1 py-2 px-4 rounded-md font-medium transition-all duration-300 ${
                      activeTab === "contact"
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    İletişim
                  </button>
                  <button
                    onClick={() => setActiveTab("reservation")}
                    className={`flex-1 py-2 px-4 rounded-md font-medium transition-all duration-300 ${
                      activeTab === "reservation"
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Rezervasyon
                  </button>
                </div>

                {/* Contact Form */}
                {activeTab === "contact" && (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="font-semibold text-2xl mb-6">Bize Mesaj Gönderin</h3>
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        İsim
                      </label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Adınız"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        E-posta
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="E-posta adresiniz"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-2">
                        Telefon
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Telefon numaranız"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">
                        Mesaj
                      </label>
                      <Textarea
                        id="message"
                        placeholder="Mesajınız"
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary">
                      Mesaj Gönder
                    </Button>
                  </form>
                )}

                {/* Reservation Form */}
                {activeTab === "reservation" && (
                  <form onSubmit={handleReservation} className="space-y-4">
                    <h3 className="font-semibold text-2xl mb-6">Rezervasyon Yapın</h3>
                    <div>
                      <label htmlFor="res-name" className="block text-sm font-medium mb-2">
                        İsim
                      </label>
                      <Input
                        id="res-name"
                        type="text"
                        placeholder="Adınız"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="res-email" className="block text-sm font-medium mb-2">
                        E-posta
                      </label>
                      <Input
                        id="res-email"
                        type="email"
                        placeholder="E-posta adresiniz"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="res-phone" className="block text-sm font-medium mb-2">
                        Telefon
                      </label>
                      <Input
                        id="res-phone"
                        type="tel"
                        placeholder="Telefon numaranız"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="date" className="block text-sm font-medium mb-2">
                          Tarih
                        </label>
                        <Input
                          id="date"
                          type="date"
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="guests" className="block text-sm font-medium mb-2">
                          Kişi Sayısı
                        </label>
                        <Input
                          id="guests"
                          type="number"
                          placeholder="2"
                          min="1"
                          max="20"
                          value={formData.guests}
                          onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="res-message" className="block text-sm font-medium mb-2">
                        Özel İstekler (Opsiyonel)
                      </label>
                      <Textarea
                        id="res-message"
                        placeholder="Özel isteklerinizi yazın..."
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary">
                      <Calendar className="mr-2 h-4 w-4" />
                      Rezervasyon Yap
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Map */}
        <div className={`max-w-6xl mx-auto transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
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
