import type React from "react"
import type { Metadata } from "next"
import { Cormorant_Garamond, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { CartProvider } from "@/lib/cart-context"
import { CartDrawer } from "@/components/cart-drawer"
import "./globals.css"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Naysa Fashion | Premium Traditional & Western Wear",
  description:
    "Discover exquisite bridal collections, lehengas, gowns, sarees, and designer suits at Naysa Fashion by Rajan Gupta. Premium fashion boutique in Panipat, Haryana.",
  keywords: "bridal wear, lehenga, saree, gown, designer suits, traditional wear, western wear, Panipat fashion",
  generator: 'v0.app',
  // ❌ REMOVED: icons: 'app/icon.png' (Next.js automatically finds app/icon.png)
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      {/* 👇 This part is correct and fixes the console error */}
      <body
        className={`${cormorant.variable} ${inter.variable} font-sans antialiased`}
        suppressHydrationWarning={true}
      >
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
        <Analytics />
      </body>
    </html>
  )
}