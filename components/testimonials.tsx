import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Ahmet Yılmaz",
    location: "İstanbul",
    rating: 5,
    comment: "40 yıldır ciğer yiyorum ama Mahmut Usta'nın eli değmiş ciğer bambaşka. Kesinlikle tavsiye ederim!",
  },
  {
    name: "Zeynep Kaya",
    location: "İstanbul",
    rating: 5,
    comment: "Semtimizin en iyi ciğercisi. Hem ciğer hem kebap mükemmel, aile ortamı çok sıcak ve samimi.",
  },
  {
    name: "Mehmet Demir",
    location: "İstanbul",
    rating: 5,
    comment:
      "Her gelişimde mutlaka uğradığım adres. Lezzet, kalite ve hizmet bir arada. Emeği geçen herkese teşekkürler.",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-3">Müşterilerimiz Ne Diyor?</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-4"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Binlerce mutlu müşterimizin deneyimleri
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-2 hover:border-primary transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed italic">"{testimonial.comment}"</p>
                <div className="border-t pt-4">
                  <p className="font-bold text-foreground text-base">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
