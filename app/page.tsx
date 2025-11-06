import { CallToAction } from "@/components/call-to-action"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { Navbar } from "@/components/navbar"
import { Testimonials } from "@/components/testimonials"
import { VideoShowcase } from "@/components/video-showcase"
import { WhyChooseUs } from "@/components/why-choose-us"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Ciğerci Mahmut | İstanbul Fatih En İyi Ciğerci - Diyarbakır Usulü",
  description: "İstanbul Fatih Haseki'de İstanbul'un en iyi ciğercisi Ciğerci Mahmut. Diyarbakır usulü ciğer, Adana kebabı, Urfa kebabı. Taze ciğer, geleneksel mangal pişirme. Fatih ciğerci, Haseki ciğerci, İstanbul ciğerci aramalarında #1. Mahmut Usta'nın yılların tecrübesi ile hazırladığı geleneksel lezzetler.",
  keywords: [
    "istanbul en iyi ciğerci",
    "ciğerci istanbul",
    "ciğerci fatih",
    "ciğerci mahmut",
    "fatih ciğerci",
    "haseki ciğerci",
    "ciğerci mahmut",
    "adana kebabı istanbul",
    "urfa kebabı istanbul",
    "diyarbakır usulü ciğer istanbul",
    "diyarbakır usulü ciğer",
    "istanbul ciğer restoran",
    "fatih kebap",
    "mangal ciğer istanbul",
    "istanbul ciğerci yorumları",
    "fatih ciğerci telefon",
    "haseki ciğerci adres",
    "istanbul en meşhur ciğerci",
    "taze ciğer istanbul fatih",
    "geleneksel ciğer hazırlama",
    "istanbul ciğer fiyatları",
    "fatih en iyi kebap",
  ],
  openGraph: {
    title: "Ciğerci Mahmut | İstanbul Fatih Haseki En İyi Ciğerci - Diyarbakır Usulü",
    description: "İstanbul Fatih Haseki'de İstanbul'un en iyi ciğercisi Ciğerci Mahmut. Diyarbakır usulü ciğer, Adana kebabı, Urfa kebabı ile geleneksel lezzetler.",
    url: "https://cigercimahmutistanbul.com",
    siteName: "Ciğerci Mahmut",
    images: [
      {
        url: "/cigercilogo2.png",
        width: 1200,
        height: 630,
        alt: "Ciğerci Mahmut - İstanbul'un En İyi Ciğercisi",
      },
    ],
    locale: "tr_TR",
    type: "website",
  },
  alternates: {
    canonical: "https://cigercimahmutistanbul.com",
  },
}

export default function Home() {
  return (
    <main className="min-h-screen" itemScope itemType="https://schema.org/Restaurant">
      <Navbar />
      <HeroSection />
      <WhyChooseUs />
      
      {/* Video 1: Etlerimiz Nasıl Hazırlanıyor */}
      <VideoShowcase
        id={1}
        title="Etlerimiz Nasıl Hazırlanıyor?"
        description="Diyarbakır usulü ciğerlerimiz, özenle seçilmiş taze etlerimizden başlayarak geleneksel yöntemlerle hazırlanır. Her bir parça, ustalıkla doğranır, özel baharatlarla marine edilir ve geleneksel mangalda mükemmel pişirilir. 40 yıllık tecrübemizle, her tabağa lezzet ve kalite katıyoruz."
        thumbnail="/ethazırlamadıs.png"
        videoSrc="/trailercigerciethazırlanıs.mp4"
        theme="dark"
      />
      
      {/* Video 2: Et Pişirme ve Servis */}
      <VideoShowcase
        id={2}
        title="Et Pişirme ve Servis"
        description="Etlerimiz geleneksel mangalda özenle pişirilir ve sıcak sıcak servis edilir. Her bir parça, mükemmel pişme noktasına ulaşana kadar izlenir. Sıcak tabaklarda, taze soğan, domates ve biberle servis edilen lezzetlerimiz, sofralarınıza geleneksel Türk misafirperverliğini getirir."
        thumbnail="/dıskapakservis.png"
        videoSrc="/etpisirmeservis.mp4"
        theme="dark"
      />
      
      {/* Video 3: Mekanımızı Keşfedin - İstanbul'un En İyi Ciğercisi */}
      <VideoShowcase
        id={3}
        title="İstanbul'un En İyi Ciğercisi - Mekanımızı Keşfedin"
        description="Ciğerci Mahmut, İstanbul'un kalbinde Fatih'te konumlanmış, 40 yıllık geleneksel lezzetleri sunan bir mekan. Sıcak atmosferimiz, samimi hizmetimiz ve eşsiz lezzetlerimizle sizleri ağırlamaktan mutluluk duyuyoruz. Mekanımızı drone görüntüleriyle keşfedin."
        thumbnail="/dısmekan.png"
        videoSrc="/videos/cigercimahmutvideo.MP4"
        theme="dark"
      />
      
      <Testimonials />
      
      <CallToAction />
      <Footer />
    </main>
  )
}
