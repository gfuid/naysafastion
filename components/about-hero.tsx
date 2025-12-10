import Image from "next/image"

export function AboutHero() {
  return (
    <section className="pt-32 pb-16 bg-muted">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-accent text-sm font-medium tracking-widest uppercase mb-3">Our Story</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              Crafting Elegance Since Generations
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Naysa Fashion by Rajan Gupta has been a trusted name in Panipat for premium traditional and western wear,
              bringing you the finest collections that celebrate Indian craftsmanship and contemporary style.
            </p>
          </div>
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
            <Image
              src="/elegant-indian-bridal-fashion-model-wearing-red-le.jpg"
              alt="Naysa Fashion Boutique"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
