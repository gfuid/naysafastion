import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about-hero"
import { AboutStory } from "@/components/about-story"
import { AboutValues } from "@/components/about-values"
import { AboutStats } from "@/components/about-stats"

export const metadata = {
  title: "About Us | Naysa Fashion",
  description:
    "Learn about Naysa Fashion by Rajan Gupta - a premium fashion boutique in Panipat offering traditional and western wear.",
}

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <AboutHero />
      <AboutStory />
      <AboutValues />
      <AboutStats />
      <Footer />
    </main>
  )
}
