import Link from "next/link"
import { MapPin, Phone, Clock, Instagram, Facebook, Mail } from "lucide-react"

const contactDetails = [
  {
    icon: MapPin,
    title: "Visit Our Store",
    content: "100-R, Old Court, near Red Light New Turn, Sukhdev Nagar, Chowk, Panipat, Haryana 132103",
    link: "https://maps.google.com",
    linkText: "Get Directions",
  },
  {
    icon: Phone,
    title: "Call Us",
    content: "0180 400 1500",
    link: "tel:01804001500",
    linkText: "Call Now",
  },
  {
    icon: Clock,
    title: "Store Hours",
    content: "Open Daily: 10 AM - 8 PM",
    link: null,
    linkText: null,
  },
  {
    icon: Mail,
    title: "Email Us",
    content: "info@naysafashion.com",
    link: "mailto:info@naysafashion.com",
    linkText: "Send Email",
  },
]

export function ContactInfo() {
  return (
    <div>
      <h2 className="text-3xl font-bold text-foreground mb-2">Contact Information</h2>
      <p className="text-muted-foreground mb-8">We're here to help you find the perfect outfit for every occasion.</p>

      <div className="space-y-6">
        {contactDetails.map((detail) => (
          <div key={detail.title} className="flex gap-4 p-6 bg-card rounded-lg border border-border">
            <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center shrink-0">
              <detail.icon className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">{detail.title}</h3>
              <p className="text-muted-foreground mb-2">{detail.content}</p>
              {detail.link && (
                <Link href={detail.link} className="text-accent hover:text-accent/80 font-medium text-sm">
                  {detail.linkText} →
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Social Links */}
      <div className="mt-8 p-6 bg-muted rounded-lg">
        <h3 className="font-semibold text-foreground mb-4">Follow Us</h3>
        <div className="flex gap-4">
          <Link
            href="#"
            className="w-12 h-12 bg-card rounded-full flex items-center justify-center hover:bg-accent/20 transition-colors"
          >
            <Instagram className="h-5 w-5 text-foreground" />
          </Link>
          <Link
            href="#"
            className="w-12 h-12 bg-card rounded-full flex items-center justify-center hover:bg-accent/20 transition-colors"
          >
            <Facebook className="h-5 w-5 text-foreground" />
          </Link>
        </div>
        <p className="text-muted-foreground text-sm mt-4">
          Follow us on social media for the latest collections and updates!
        </p>
      </div>
    </div>
  )
}
