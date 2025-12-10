import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Shubham Maan",
    text: "Best quality dresses and good staff services. The collection is amazing and prices are reasonable.",
    rating: 5,
  },
  {
    name: "Dhruv Goel",
    text: "You get better variety with less price and professional staff behaviour. Highly recommended!",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    text: "Found my dream bridal lehenga here! The designs are unique and the quality is exceptional.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-medium tracking-widest uppercase mb-3">Testimonials</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">What Our Customers Say</h2>
          <p className="text-muted-foreground text-lg">Rated 4.4 stars from 137+ Google reviews</p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={testimonial.name} className="bg-card p-8 rounded-lg border border-border relative">
              <Quote className="absolute top-6 right-6 h-10 w-10 text-accent/20" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground/80 leading-relaxed mb-6 text-lg">"{testimonial.text}"</p>
              <p className="font-semibold text-foreground">{testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
