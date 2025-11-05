import { Footer } from "@/components/footer"
import { GalleryFull } from "@/components/gallery-full"
import { Navbar } from "@/components/navbar"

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
