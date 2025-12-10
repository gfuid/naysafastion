import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { CollectionsPreview } from "@/components/collections-preview"
import { FeaturedProducts } from "@/components/featured-products"
import { Testimonials } from "@/components/testimonials"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <CollectionsPreview />
      <FeaturedProducts />
      <Testimonials />
      <CTASection />
      <Footer />
    </main>
  )
}
