"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Heart, Filter, ShoppingBag } from "lucide-react"
import { useCart } from "@/lib/cart-context"

const categories = ["All", "Bridal", "Lehengas", "Sarees", "Gowns", "Suits", "Crop Tops"]

const allProducts = [
  {
    id: 1,
    name: "Royal Bridal Lehenga",
    price: "₹85,000",
    image: "/red-bridal-lehenga-with-heavy-gold-embroidery.jpg",
    category: "Bridal",
  },
  {
    id: 2,
    name: "Pink Designer Lehenga",
    price: "₹52,000",
    image: "/designer-lehenga-pink-with-intricate-embroidery.jpg",
    category: "Lehengas",
  },
  {
    id: 3,
    name: "Emerald Evening Gown",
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
    name: "Maroon Anarkali Suit",
    price: "₹18,500",
    image: "/maroon-anarkali-suit-with-golden-embroidery.jpg",
    category: "Suits",
  },
  {
    id: 6,
    name: "Golden Silk Saree",
    price: "₹32,000",
    image: "/elegant-silk-saree-with-gold-border-draped-on-mann.jpg",
    category: "Sarees",
  },
  {
    id: 7,
    name: "Bridal Reception Lehenga",
    price: "₹95,000",
    image: "/elegant-indian-bridal-lehenga-red-and-gold-embroid.jpg",
    category: "Bridal",
  },
  {
    id: 8,
    name: "Navy Blue Gown",
    price: "₹38,000",
    image: "/navy-blue-floor-length-gown-with-silver-beading.jpg",
    category: "Gowns",
  },
  {
    id: 9,
    name: "Pastel Pink Lehenga",
    price: "₹48,000",
    image: "/pastel-pink-lehenga-with-mirror-work.jpg",
    category: "Lehengas",
  },
  {
    id: 10,
    name: "Embroidered Crop Top Set",
    price: "₹12,500",
    image: "/golden-embroidered-crop-top-with-skirt.jpg",
    category: "Crop Tops",
  },
  {
    id: 11,
    name: "Burgundy Palazzo Suit",
    price: "₹22,000",
    image: "/burgundy-palazzo-suit-with-golden-work.jpg",
    category: "Suits",
  },
  {
    id: 12,
    name: "Red Silk Saree",
    price: "₹35,000",
    image: "/red-silk-saree-with-gold-border.jpg",
    category: "Sarees",
  },
]

export function CollectionsTabs() {
  const [activeCategory, setActiveCategory] = useState("All")
  const { addItem } = useCart()

  const filteredProducts =
    activeCategory === "All" ? allProducts : allProducts.filter((product) => product.category === activeCategory)

  const handleAddToCart = (product: (typeof allProducts)[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    })
  }

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className={
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "border-border text-foreground hover:bg-muted"
              }
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-muted-foreground">
            Showing <span className="text-foreground font-semibold">{filteredProducts.length}</span> products
          </p>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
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
                <div className="absolute top-4 left-4">
                  <span className="bg-accent text-accent-foreground text-xs font-medium px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>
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
              <h3 className="font-semibold text-foreground text-lg mb-1">{product.name}</h3>
              <p className="text-accent font-bold text-lg">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
