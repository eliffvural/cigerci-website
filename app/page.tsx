import { CallToAction } from "@/components/call-to-action"
import { FeaturedDishes } from "@/components/featured-dishes"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { MenuPreview } from "@/components/menu-preview"
import { Navbar } from "@/components/navbar"
import { Testimonials } from "@/components/testimonials"
import { VideoShowcase } from "@/components/video-showcase"
import { WhyChooseUs } from "@/components/why-choose-us"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturedDishes />
      <WhyChooseUs />
      
      {/* Video 1: Mekan/Konum */}
      <VideoShowcase
        id={1}
        title="Mekanımızı Keşfedin"
        description="Ciğerci Mahmut'un sıcak atmosferi ve İstanbul'un en iyi ciğer mekanını görün. Geleneksel lezzetlerimizi sunduğumuz mekanımızı ziyaret edin."
        thumbnail="/grilled-liver-skewers-on-charcoal.jpg"
        videoSrc="/videos/cigercimahmutvideo.MP4"
        theme="dark"
      />
      
      <MenuPreview />
      
      {/* Video 2: Et Hazırlama */}
      <VideoShowcase
        id={2}
        title="Et Hazırlama Süreci"
        description="Özenle seçilmiş etlerimizin doğrama ve hazırlanma süreci"
        thumbnail="/grilled-liver-skewers-on-charcoal.jpg"
        videoSrc="/videos/cigercimahmutvideo2.MP4"
        theme="dark"
      />
      
      <Testimonials />
      
      <CallToAction />
      <Footer />
    </main>
  )
}
