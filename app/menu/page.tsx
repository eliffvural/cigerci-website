import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Menü | Ciğer Şiş, Adana Kebabı, Urfa Kebabı | Ciğerci Mahmut",
  description: "Ciğerci Mahmut menüsü. Ciğer şiş, ciğer porsiyon, ciğer dürüm, Adana kebabı, Urfa kebabı, karışık ızgara, çoban salata, baklava, künefe. İstanbul Fatih'te en iyi ciğer ve kebap çeşitleri. Fiyatlar ve menü detayları.",
  keywords: [
    "ciğerci mahmut menü",
    "istanbul ciğer menü",
    "fatih ciğer fiyatları",
    "adana kebabı fiyat",
    "urfa kebabı fiyat",
    "ciğer şiş fiyat",
    "ciğer porsiyon fiyat",
    "karışık ızgara fiyat",
    "istanbul kebap menü",
    "fatih restoran menü",
  ],
  openGraph: {
    title: "Menü | Ciğerci Mahmut - İstanbul'un En İyi Ciğercisi",
    description: "Ciğerci Mahmut menüsü. Ciğer şiş, Adana kebabı, Urfa kebabı ve daha fazlası.",
    url: "https://cigercimahmutistanbul.com/menu",
    type: "website",
  },
  alternates: {
    canonical: "https://cigercimahmutistanbul.com/menu",
  },
}

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-16 sm:pt-20 pb-8 sm:pb-12 md:pb-20 px-3 sm:px-4 md:px-8 lg:px-12">
        {/* Menu Image - Responsive with mobile optimization */}
        <div className="w-full flex items-center justify-center overflow-hidden">
          <div className="w-full max-w-full py-4 sm:py-6 md:py-8 lg:py-12 xl:py-16">
            <div className="bg-card rounded-xl sm:rounded-2xl shadow-2xl p-2 sm:p-4 md:p-6 lg:p-8 border border-border/50 flex items-center justify-center">
              <img
                src="/menu.avif"
                alt="Ciğerci Mahmut Menü - İstanbul Fatih Haseki Ciğerci Menüsü"
                className="rounded-lg w-full h-auto max-w-full"
                style={{ 
                  maxWidth: '100%',
                  height: 'auto',
                  objectFit: 'contain',
                  width: '100%'
                }}
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
