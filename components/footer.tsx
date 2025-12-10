import Link from "next/link"
import Image from "next/image"
import { Instagram, Facebook, MapPin, Phone, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Image
              src="/images/image.png"
              alt="Naysa Fashion"
              width={140}
              height={70}
              className="h-16 w-auto brightness-150"
            />
            <p className="text-primary-foreground/80 leading-relaxed">
              Premium traditional and western wear boutique offering the finest bridal collections, lehengas, gowns,
              sarees, and designer suits.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {["Home", "Collections", "About", "Contact"].map((link) => (
                <li key={link}>
                  <Link
                    href={link === "Home" ? "/" : `/${link.toLowerCase()}`}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Collections</h3>
            <ul className="space-y-3">
              {["Bridal Wear", "Lehengas", "Sarees", "Gowns", "Designer Suits"].map((item) => (
                <li key={item}>
                  <Link
                    href="/collections"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Visit Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-1 shrink-0" />
                <span className="text-primary-foreground/80">
                  100-R, Old Court, near Red Light New Turn, Sukhdev Nagar, Chowk, Panipat, Haryana 132103
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0" />
                <span className="text-primary-foreground/80">0180 400 1500</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0" />
                <span className="text-primary-foreground/80">Open Daily · Closes 8 PM</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              <Link href="#" className="hover:text-accent transition-colors">
                <Instagram className="h-6 w-6" />
              </Link>
              <Link href="#" className="hover:text-accent transition-colors">
                <Facebook className="h-6 w-6" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center">
          <p className="text-primary-foreground/60">
            © {new Date().getFullYear()} Naysa Fashion by Rajan Gupta. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
