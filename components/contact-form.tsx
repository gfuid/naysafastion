"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Send, CheckCircle } from "lucide-react"

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-foreground mb-2">Send Us a Message</h2>
      <p className="text-muted-foreground mb-8">
        Fill out the form below and we'll get back to you as soon as possible.
      </p>

      {isSubmitted ? (
        <div className="bg-accent/20 rounded-lg p-8 text-center">
          <CheckCircle className="h-16 w-16 text-accent mx-auto mb-4" />
          <h3 className="text-2xl font-semibold text-foreground mb-2">Message Sent!</h3>
          <p className="text-muted-foreground">Thank you for reaching out. We'll respond within 24 hours.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground">
                Full Name
              </Label>
              <Input id="name" placeholder="Your name" required className="bg-card border-border focus:border-accent" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-foreground">
                Phone Number
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                required
                className="bg-card border-border focus:border-accent"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              required
              className="bg-card border-border focus:border-accent"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="occasion" className="text-foreground">
              Occasion / Interest
            </Label>
            <Input
              id="occasion"
              placeholder="e.g., Wedding, Party, Casual"
              className="bg-card border-border focus:border-accent"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="text-foreground">
              Your Message
            </Label>
            <Textarea
              id="message"
              placeholder="Tell us about what you're looking for..."
              rows={5}
              required
              className="bg-card border-border focus:border-accent resize-none"
            />
          </div>

          <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
            Send Message
            <Send className="ml-2 h-5 w-5" />
          </Button>
        </form>
      )}
    </div>
  )
}
