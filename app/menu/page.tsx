import { Navbar } from "@/components/navbar"
import { MenuSection } from "@/components/menu-section"
import { Footer } from "@/components/footer"

export default function MenuPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <MenuSection />
      </div>
      <Footer />
    </main>
  )
}
