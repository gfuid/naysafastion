import Image from "next/image"

export function AboutStory() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[3/4] rounded-lg overflow-hidden">
              <Image
                src="/designer-lehenga-pink-with-intricate-embroidery.jpg"
                alt="Our Craft"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-accent/20 rounded-lg -z-10" />
          </div>

          <div>
            <p className="text-accent text-sm font-medium tracking-widest uppercase mb-3">The Naysa Journey</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Where Tradition Meets Modern Elegance
            </h2>
            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <p>
                Founded by Rajan Gupta, Naysa Fashion began with a simple vision: to bring the finest traditional and
                western wear to the people of Panipat and beyond. What started as a small boutique has grown into one of
                the most trusted names in fashion.
              </p>
              <p>
                We specialize in bridal collections, lehengas, gowns, crop tops, sarees, unstitched suits, and readymade
                suits. Each piece in our collection is carefully curated to ensure the highest quality fabrics,
                intricate craftsmanship, and timeless designs.
              </p>
              <p>
                Our commitment to excellence has earned us a 4.4-star rating from over 137 satisfied customers who
                appreciate our dedication to quality and service.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
