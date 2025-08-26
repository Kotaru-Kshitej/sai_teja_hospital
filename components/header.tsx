"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Phone, Menu, X, Clock, MapPin } from "lucide-react"
import Link from "next/link"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background border-b">
      {/* Top utility bar */}
      <div className="bg-primary text-primary-foreground py-2">
        <div className="container mx-auto px-4 flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>24x7 Emergency</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>Near Old Police Station, Miyapur</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:919573026869" className="flex items-center gap-1 hover:text-accent transition-colors">
              <Phone className="h-4 w-4" />
              <span>91 9573026869</span>
            </a>
            <a href="https://wa.me/919573026869" className="text-accent hover:text-accent/80 transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">
            Sai Teja Hospitals
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/specialties" className="text-foreground hover:text-primary transition-colors">
              Specialties
            </Link>
            <Link href="/doctors" className="text-foreground hover:text-primary transition-colors">
              Doctors
            </Link>
            <Link href="/facilities" className="text-foreground hover:text-primary transition-colors">
              Facilities
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a href="tel:919573026869">
              <Button variant="outline" size="sm">
                <Phone className="h-4 w-4 mr-2" />
                Call Now
              </Button>
            </a>
            <Link href="/appointments">
              <Button className="bg-accent hover:bg-accent/90">Book Appointment</Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t pt-4">
            <div className="flex flex-col space-y-3">
              <Link href="/" className="text-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/specialties" className="text-foreground hover:text-primary transition-colors">
                Specialties
              </Link>
              <Link href="/doctors" className="text-foreground hover:text-primary transition-colors">
                Doctors
              </Link>
              <Link href="/facilities" className="text-foreground hover:text-primary transition-colors">
                Facilities
              </Link>
              <Link href="/about" className="text-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
                Contact
              </Link>
              <div className="flex flex-col gap-2 pt-3 border-t">
                <a href="tel:919573026869">
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now
                  </Button>
                </a>
                <Link href="/appointments">
                  <Button className="bg-accent hover:bg-accent/90 w-full">Book Appointment</Button>
                </Link>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
