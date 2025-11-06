import { Navbar } from "@/components/navbar"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "İletişim | Adres, Telefon, Rezervasyon | Ciğerci Mahmut Fatih",
  description: "Ciğerci Mahmut iletişim bilgileri. Haseki Sultan, Dr. Adnan Adıvar Cd. No:12, Fatih/İstanbul. Telefon: (0212) 588 17 26. Çalışma saatleri: Her gün 11:00 - 23:00. Rezervasyon ve iletişim için bize ulaşın.",
  keywords: [
    "ciğerci mahmut adres",
    "ciğerci mahmut telefon",
    "fatih ciğerci adres",
    "haseki ciğerci telefon",
    "istanbul ciğerci rezervasyon",
    "fatih restoran adres",
    "ciğerci mahmut iletişim",
    "fatih ciğerci harita",
  ],
  openGraph: {
    title: "İletişim | Ciğerci Mahmut - Fatih Haseki",
    description: "Ciğerci Mahmut iletişim bilgileri. Adres: Haseki Sultan, Dr. Adnan Adıvar Cd. No:12, Fatih/İstanbul.",
    url: "https://cigercimahmutistanbul.com/contact",
    type: "website",
  },
  alternates: {
    canonical: "https://cigercimahmutistanbul.com/contact",
  },
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <ContactSection />
      </div>
      <Footer />
    </main>
  )
}
