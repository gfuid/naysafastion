"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { X, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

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

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState(allProducts)

  const handleSearch = useCallback((searchQuery: string) => {
    setQuery(searchQuery)
    if (!searchQuery.trim()) {
      setResults(allProducts)
      return
    }
    const filtered = allProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()),
    )
    setResults(filtered)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
      setQuery("")
      setResults(allProducts)
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [onClose])

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-x-4 top-20 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl z-50 bg-background rounded-xl shadow-2xl max-h-[80vh] overflow-hidden flex flex-col">
        {/* Search Header */}
        <div className="p-4 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search for lehengas, sarees, gowns..."
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10 pr-10 h-12 text-lg bg-muted border-0 focus-visible:ring-2 focus-visible:ring-primary"
              autoFocus
            />
            <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-4">
          {results.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No products found for "{query}"</p>
              <p className="text-muted-foreground text-sm mt-2">Try searching for something else</p>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground mb-4">
                {query ? `${results.length} results for "${query}"` : "Popular Products"}
              </p>
              {results.map((product) => (
                <Link
                  key={product.id}
                  href="/collections"
                  onClick={onClose}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors"
                >
                  <div className="relative w-16 h-20 rounded-md overflow-hidden flex-shrink-0">
                    <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground truncate">{product.name}</h3>
                    <p className="text-muted-foreground text-sm">{product.category}</p>
                    <p className="text-accent font-bold mt-1">{product.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
