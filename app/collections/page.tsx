import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CollectionsHero } from "@/components/collections-hero"
import { CollectionsTabs } from "@/components/collections-tabs"

export const metadata = {
  title: "Collections | Naysa Fashion",
  description:
    "Explore our curated collections of bridal wear, lehengas, sarees, gowns, and designer suits at Naysa Fashion.",
}

export default function CollectionsPage() {
  return (
    <main>
      <Navbar />
      <CollectionsHero />
      <CollectionsTabs />
      <Footer />
    </main>
  )
}
