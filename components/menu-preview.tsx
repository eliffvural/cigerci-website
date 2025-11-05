import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { ChevronRight, Sparkles } from "lucide-react"

const featuredItems = [
  {
    name: "Ciğer Şiş",
    description: "Özel baharatlarla marine edilmiş, mangalda közlenmiş ciğer",
    price: "180",
    image: "/grilled-liver-skewers-on-charcoal.jpg",
    badge: "Özel Tavsiye",
  },
  {
    name: "Adana Kebap",
    description: "Geleneksel baharatlarla hazırlanmış acılı kıyma kebap",
    price: "200",
    image: "/adana-kebab-on-skewers.jpg",
    badge: "Popüler",
  },
  {
    name: "Karışık Izgara",
    description: "Ciğer, kebap ve köfte ile zengin ızgara tabağı",
    price: "250",
    image: "/mixed-turkish-grill-platter.jpg",
    badge: "En Çok Tercih Edilen",
  },
]

export function MenuPreview() {
  return (
    <section className="py-20 bg-gradient-to-b from-background via-muted/30 to-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(139,69,19,0.05),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(184,134,11,0.05),transparent_50%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">Öne Çıkan Lezzetler</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-3">Menümüzden Seçmeler</h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-primary" />
            <div className="w-3 h-3 rotate-45 bg-primary" />
            <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-primary" />
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            En sevilen lezzetlerimizden özenle seçilmiş özel tarifler
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12 max-w-7xl mx-auto">
          {featuredItems.map((item, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-2 border-border hover:border-primary/30 transition-all duration-500 hover:shadow-2xl bg-card relative hover:-translate-y-2"
            >
              <div className="absolute top-4 right-4 z-20 bg-gradient-to-r from-primary to-accent text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300">
                {item.badge}
              </div>

              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <CardContent className="p-6 space-y-4">
                <h3 className="text-xl font-serif font-bold text-foreground group-hover:text-primary transition-colors">
                  {item.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed min-h-[3rem]">{item.description}</p>

                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Fiyat</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-bold text-primary font-serif">{item.price}</span>
                    <span className="text-base text-primary font-semibold">₺</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] hover:bg-right text-white text-base px-10 py-6 shadow-2xl hover:shadow-primary/50 transition-all duration-500 hover:scale-105 font-semibold group relative overflow-hidden"
          >
            <Link href="/menu" className="flex items-center gap-2">
              <span className="relative z-10">Tüm Menüyü Keşfedin</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
