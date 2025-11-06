import { Navbar } from "@/components/navbar"
import { AboutSection } from "@/components/about-section"
import { Footer } from "@/components/footer"
import { VideoShowcase } from "@/components/video-showcase"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Hakkımızda | Mahmut Usta'nın 40 Yıllık Hikayesi | Ciğerci Mahmut",
  description: "Diyarbakır'da başlayan hikayemiz, bugün İstanbul Fatih'te devam ediyor. Mahmut Usta'nın yılların tecrübesi, geleneksel pişirme yöntemleri ve taze malzemelerle İstanbul'un en iyi ciğercisi. Diyarbakır usulü ciğer, geleneksel mangal pişirme teknikleri.",
  keywords: [
    "ciğerci mahmut hikayesi",
    "mahmut usta",
    "diyarbakır usulü ciğer",
    "istanbul en iyi ciğerci hikayesi",
    "geleneksel ciğerci",
    "fatih ciğerci tarihi",
    "40 yıllık ciğerci",
  ],
  openGraph: {
    title: "Hakkımızda | Ciğerci Mahmut - 40 Yıllık Hikaye",
    description: "İstanbul'un en iyi ciğercisi. Mahmut Usta'nın hikayesi ve geleneksel ciğer ustalığı.",
    url: "https://cigercimahmutistanbul.com/about",
    type: "website",
  },
  alternates: {
    canonical: "https://cigercimahmutistanbul.com/about",
  },
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <AboutSection />
        
        {/* Et Hazırlama Video */}
        <VideoShowcase
          id={1}
          title="Etlerimiz Nasıl Hazırlanıyor?"
          description="Diyarbakır usulü ciğerlerimiz, özenle seçilmiş taze etlerimizden başlayarak geleneksel yöntemlerle hazırlanır. Her bir parça, ustalıkla doğranır, özel baharatlarla marine edilir ve geleneksel mangalda mükemmel pişirilir. 40 yıllık tecrübemizle, her tabağa lezzet ve kalite katıyoruz."
          thumbnail="/ethazırlamadıs.png"
          videoSrc="/trailercigerciethazırlanıs.mp4"
          theme="dark"
        />
        
        {/* Et Pişirme Video */}
        <VideoShowcase
          id={2}
          title="Et Pişirme ve Servis"
          description="Etlerimiz geleneksel mangalda özenle pişirilir ve sıcak sıcak servis edilir. Her bir parça, mükemmel pişme noktasına ulaşana kadar izlenir. Sıcak tabaklarda, taze soğan, domates ve biberle servis edilen lezzetlerimiz, sofralarınıza geleneksel Türk misafirperverliğini getirir."
          thumbnail="/dıskapakservis.png"
          videoSrc="/etpisirmeservis.mp4"
          theme="dark"
        />
      </div>
      <Footer />
    </main>
  )
}
