import { Sparkles, Heart, Award, Users } from "lucide-react"

const values = [
  {
    icon: Sparkles,
    title: "Quality Craftsmanship",
    description: "Every piece is crafted with attention to detail, using premium fabrics and traditional techniques.",
  },
  {
    icon: Heart,
    title: "Customer First",
    description:
      "We believe in building lasting relationships through personalized service and genuine care for our customers.",
  },
  {
    icon: Award,
    title: "Best Prices",
    description: "We offer the finest designs at competitive prices, making premium fashion accessible to everyone.",
  },
  {
    icon: Users,
    title: "Expert Guidance",
    description: "Our experienced staff helps you find the perfect outfit for every occasion with professional advice.",
  },
]

export function AboutValues() {
  return (
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-medium tracking-widest uppercase mb-3">Our Values</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">What Sets Us Apart</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our commitment to excellence drives everything we do
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value) => (
            <div key={value.title} className="bg-card p-8 rounded-lg border border-border text-center">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <value.icon className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
