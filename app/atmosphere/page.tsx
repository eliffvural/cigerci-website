import { Footer } from "@/components/footer"
import { GalleryFull } from "@/components/gallery-full"
import { Navbar } from "@/components/navbar"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Galeri | İstanbul Ciğerci Mahmut Videoları ve Fotoğrafları",
  description: "Ciğerci Mahmut galeri. Et hazırlama süreci, et pişirme, mekan görüntüleri. İstanbul Fatih'te geleneksel ciğer ve kebap hazırlama videoları. Diyarbakır usulü ciğer hazırlama, mangal pişirme teknikleri.",
  keywords: [
    "ciğerci mahmut galeri",
    "istanbul ciğerci videolar",
    "fatih ciğerci fotoğraflar",
    "ciğer hazırlama video",
    "mangal pişirme video",
    "istanbul restoran galeri",
    "fatih kebap galeri",
  ],
  openGraph: {
    title: "Galeri | Ciğerci Mahmut - İstanbul'un En İyi Ciğercisi",
    description: "Ciğerci Mahmut galeri. Et hazırlama ve pişirme videoları.",
    url: "https://cigercimahmutistanbul.com/atmosphere",
    type: "website",
  },
  alternates: {
    canonical: "https://cigercimahmutistanbul.com/atmosphere",
  },
}

export default function GalleryPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <GalleryFull />
      </div>
      <Footer />
    </main>
  )
}
