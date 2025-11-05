import { Flame, Clock, Award, Users } from "lucide-react"

const features = [
  {
    icon: Flame,
    title: "Mangal Ustalığı",
    description: "Her yemek, geleneksel mangalda özenle közlenir",
  },
  {
    icon: Clock,
    title: "40 Yıllık Tecrübe",
    description: "Mahmut Usta'nın yıllara dayanan bilgi birikimi",
  },
  {
    icon: Award,
    title: "Taze Malzeme",
    description: "Günlük temin edilen en kaliteli et ve malzemeler",
  },
  {
    icon: Users,
    title: "Aile Ortamı",
    description: "Sıcak ve samimi bir atmosferde hizmet",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-background/95 text-foreground relative overflow-hidden border-y border-border/50">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-3">Neden Ciğerci Mahmut?</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-4"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Geleneksel lezzetin modern sunumla buluştuğu adres
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4 group-hover:shadow-2xl group-hover:bg-primary/20 transition-all">
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
