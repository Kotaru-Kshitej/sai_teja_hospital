import { MapPin, Phone, Clock, Mail } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Hospital Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Sai Teja Hospitals</h3>
            <p className="text-sm opacity-90">
              Providing quality healthcare services to the community of Miyapur and surrounding areas with compassion
              and excellence.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Near Old Police Station, Miyapur</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>91 9573026869</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>24×7 Emergency Care</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <div className="space-y-2 text-sm">
              <Link href="/" className="block hover:text-accent transition-colors">
                Home
              </Link>
              <Link href="/specialties" className="block hover:text-accent transition-colors">
                Specialties
              </Link>
              <Link href="/doctors" className="block hover:text-accent transition-colors">
                Our Doctors
              </Link>
              <Link href="/appointments" className="block hover:text-accent transition-colors">
                Book Appointment
              </Link>
              <Link href="/facilities" className="block hover:text-accent transition-colors">
                Facilities
              </Link>
              <Link href="/about" className="block hover:text-accent transition-colors">
                About Us
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-semibold">Our Services</h4>
            <div className="space-y-2 text-sm">
              <div className="hover:text-accent transition-colors">Emergency Care</div>
              <div className="hover:text-accent transition-colors">Pediatrics</div>
              <div className="hover:text-accent transition-colors">General Medicine</div>
              <div className="hover:text-accent transition-colors">Orthopedics</div>
              <div className="hover:text-accent transition-colors">Gynecology</div>
              <div className="hover:text-accent transition-colors">Diagnostics</div>
            </div>
          </div>

          {/* Contact & Emergency */}
          <div className="space-y-4">
            <h4 className="font-semibold">Emergency Contact</h4>
            <div className="space-y-3">
              <a
                href="tel:919573026869"
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-3 py-2 rounded transition-colors text-sm text-left"
              >
                <Phone className="h-4 w-4" />
                Emergency: 91 9573026869
              </a>
              <a
                href="https://wa.me/919573026869"
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 px-3 py-2 rounded text-sm transition-colors"
              >
                WhatsApp Us
              </a>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4" />
                <span>info@saitejahospitals.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <div className="opacity-90">
              © 2024 Sai Teja Hospitals. All rights reserved. | Providing quality healthcare since establishment.
            </div>
            <div className="flex gap-4">
              <Link href="/privacy" className="hover:text-accent transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-accent transition-colors">
                Terms of Service
              </Link>
              <Link href="/contact" className="hover:text-accent transition-colors">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
