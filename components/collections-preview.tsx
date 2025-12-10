import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

const collections = [
  {
    title: "Bridal Collection",
    description: "Exquisite bridal ensembles for your special day",
    image: "/elegant-indian-bridal-lehenga-red-and-gold-embroid.jpg",
    count: "25+ Designs",
  },
  {
    title: "Lehengas",
    description: "Traditional lehengas with modern elegance",
    image: "/designer-lehenga-pink-with-intricate-embroidery.jpg",
    count: "40+ Styles",
  },
  {
    title: "Sarees",
    description: "Timeless sarees for every celebration",
    image: "/elegant-silk-saree-with-gold-border-draped-on-mann.jpg",
    count: "50+ Varieties",
  },
]

export function CollectionsPreview() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-medium tracking-widest uppercase mb-3">Our Collections</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">Curated For Excellence</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our carefully curated collections featuring the finest traditional and western wear
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <Link
              key={collection.title}
              href="/collections"
              className="group relative overflow-hidden rounded-lg aspect-[5/6]"
            >
              <Image
                src={collection.image || "/placeholder.svg"}
                alt={collection.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                <p className="text-sm font-medium text-accent mb-2">{collection.count}</p>
                <h3 className="text-2xl font-bold mb-2">{collection.title}</h3>
                <p className="text-primary-foreground/80 mb-4">{collection.description}</p>
                <span className="inline-flex items-center gap-2 text-accent font-medium group-hover:gap-4 transition-all">
                  Explore <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
