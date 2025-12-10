const stats = [
  { number: "137+", label: "Happy Customers" },
  { number: "4.4", label: "Google Rating" },
  { number: "500+", label: "Designs Available" },
  { number: "10+", label: "Years Experience" },
]

export function AboutStats() {
  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-accent mb-2">{stat.number}</p>
              <p className="text-primary-foreground/80 text-lg">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
