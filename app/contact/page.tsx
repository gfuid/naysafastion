import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactHero } from "@/components/contact-hero"
import { ContactForm } from "@/components/contact-form"
import { ContactInfo } from "@/components/contact-info"
import { ContactMap } from "@/components/contact-map"

export const metadata = {
  title: "Contact Us | Naysa Fashion",
  description:
    "Get in touch with Naysa Fashion. Visit our store in Panipat or book an appointment for personalized fashion consultation.",
}

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <ContactHero />
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </section>
      <ContactMap />
      <Footer />
    </main>
  )
}
