"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Heart, ShoppingBag } from "lucide-react"
import { useCart } from "@/lib/cart-context"

const products = [
  {
    id: 1,
    name: "Royal Bridal Lehenga",
    price: "₹85,000",
    image: "/red-bridal-lehenga-with-heavy-gold-embroidery.jpg",
    category: "Bridal",
  },
  {
    id: 3,
    name: "Designer Gown",
    price: "₹45,000",
    image: "/elegant-evening-gown-emerald-green-with-sequins.jpg",
    category: "Gowns",
  },
  {
    id: 4,
    name: "Banarasi Silk Saree",
    price: "₹28,000",
    image: "/royal-blue-banarasi-silk-saree-with-gold-zari-work.jpg",
    category: "Sarees",
  },
  {
    id: 5,
    name: "Anarkali Suit",
    price: "₹18,500",
    image: "/maroon-anarkali-suit-with-golden-embroidery.jpg",
    category: "Suits",
  },
]

export function FeaturedProducts() {
  const { addItem } = useCart()

  const handleAddToCart = (product: (typeof products)[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    })
  }

  return (
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <p className="text-accent text-sm font-medium tracking-widest uppercase mb-3">Featured</p>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">Bestselling Pieces</h2>
          </div>
          <Link href="/collections">
            <Button
              variant="link"
              className="text-foreground hover:text-accent mt-4 md:mt-0 p-0 h-auto font-medium text-lg"
            >
              View All Products →
            </Button>
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-card mb-4">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <button className="absolute top-4 right-4 p-2 bg-card/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-card">
                  <Heart className="h-5 w-5 text-foreground" />
                </button>
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
                    onClick={() => handleAddToCart(product)}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Add to Cart
                  </Button>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-1">{product.category}</p>
              <h3 className="font-semibold text-foreground text-lg mb-1">{product.name}</h3>
              <p className="text-accent font-bold text-lg">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
