import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/luxurious-indian-fashion-boutique-interior-with-go.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-primary/85" />
      </div>

      <div className="relative container mx-auto px-4 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 text-balance">
          Experience the Art of Fashion
        </h2>
        <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Visit our boutique in Panipat or book a personalized appointment to discover your perfect outfit
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-6">
            <Link href="/contact">
              Book Appointment
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8 py-6 bg-transparent"
          >
            <Link href="/collections">Browse Collections</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
