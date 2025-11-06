"use client"

import { ChefHat, Clock, Facebook, Instagram, Mail, MapPin, Phone, Twitter, UtensilsCrossed } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"

export function Footer() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const quickLinks = [
    { href: "/", label: "Ana Sayfa" },
    { href: "/menu", label: "Menü" },
    { href: "/atmosphere", label: "Galeri" },
    { href: "/about", label: "Hakkımızda" },
    { href: "/contact", label: "İletişim" },
  ]

  const services = [
    { name: "Kebap Çeşitleri", href: "/menu" },
    { name: "Ciğer Yemekleri", href: "/menu" },
    { name: "Geleneksel Lezzetler", href: "/menu" },
    { name: "Tatlı Çeşitleri", href: "/menu" },
    { name: "İçecekler", href: "/menu" },
  ]

  return (
    <footer className="bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-950 text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 py-16">
          {/* Company Info */}
          <div className={`transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <Link href="/" className="inline-block mb-6 group">
              <div className="relative h-20 w-48 transition-transform duration-300 group-hover:scale-105">
                <Image 
                  src="/cigercilogo2.png" 
                  alt="Ciğerci Mahmut Logo - İstanbul'un En İyi Ciğercisi Fatih Haseki" 
                  fill 
                  className="object-contain"
                  priority={false}
                />
              </div>
            </Link>
            <p className="text-white/70 leading-relaxed mb-6">
              Diyarbakır'da başlayan hikayemiz, bugün İstanbul Fatih Haseki'de geleneksel ciğer ve kebap lezzetlerini en kaliteli malzemelerle sunuyoruz. İstanbul'un en iyi ciğercisi olarak, Diyarbakır usulü ciğer, Adana kebabı ve Urfa kebabı ile hizmet veriyoruz.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary border border-white/10 hover:border-primary flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5 group-hover:text-white transition-colors" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary border border-white/10 hover:border-primary flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 group-hover:text-white transition-colors" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary border border-white/10 hover:border-primary flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5 group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={`transition-all duration-1000 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <h4 className="font-semibold text-xl mb-6 flex items-center gap-2">
              <UtensilsCrossed className="h-5 w-5 text-primary" />
              Hızlı Linkler
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-primary transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className={`transition-all duration-1000 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <h4 className="font-semibold text-xl mb-6 flex items-center gap-2">
              <ChefHat className="h-5 w-5 text-primary" />
              Hizmetlerimiz
            </h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    href={service.href}
                    className="text-white/70 hover:text-primary transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className={`transition-all duration-1000 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <h4 className="font-semibold text-xl mb-6 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              İletişim
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 group">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-white/70 text-sm">Haseki Sultan, Dr. Adnan Adıvar Cd. No:12</p>
                  <p className="text-white/70 text-sm">Fatih/İstanbul</p>
                </div>
              </div>
              <div className="flex items-start gap-3 group">
                <Phone className="h-5 w-5 text-primary mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <div>
                  <a href="tel:+902125881726" className="text-white/70 hover:text-primary transition-colors text-sm">
                    (0212) 588 17 26
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 group">
                <Mail className="h-5 w-5 text-primary mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <div>
                  <a href="mailto:info@cigercimahmutistanbul.com" className="text-white/70 hover:text-primary transition-colors text-sm">
                    info@cigercimahmutistanbul.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 group">
                <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-white/70 text-sm">Her Gün: 11:00 - 23:00</p>
                  <p className="text-white/50 text-xs">Haftanın her günü açık</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`border-t border-white/10 pt-8 pb-8 transition-all duration-1000 delay-400 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Ciğerci Mahmut. Tüm hakları saklıdır.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/contact" className="text-white/50 hover:text-primary transition-colors">
                Gizlilik Politikası
              </Link>
              <span className="text-white/30">|</span>
              <Link href="/contact" className="text-white/50 hover:text-primary transition-colors">
                Kullanım Şartları
              </Link>
              <span className="text-white/30">|</span>
              <Link href="/contact" className="text-white/50 hover:text-primary transition-colors">
                KVKK
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
