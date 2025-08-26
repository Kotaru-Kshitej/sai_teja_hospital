import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Phone, Calendar, Clock } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-primary/5 to-accent/5 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-primary leading-tight">
              Neighbourhood care, 24×7 in Miyapur
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From pediatrics to general medicine, our experienced team provides compassionate healthcare
              round-the-clock. Your health is our priority.
            </p>

            {/* USPs */}
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-5 w-5 text-accent" />
                <span>24×7 Emergency</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-5 w-5 text-accent" />
                <span>Cashless Insurance</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-5 w-5 text-accent" />
                <span>In-house Diagnostics</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Search className="h-5 w-5 text-accent" />
                <span>Onsite Pharmacy</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/appointments">
                <Button size="lg" className="bg-accent hover:bg-accent/90">
                  <Calendar className="h-5 w-5 mr-2" />
                  Book Appointment
                </Button>
              </Link>
              <a href="tel:919573026869">
                <Button size="lg" variant="outline">
                  <Phone className="h-5 w-5 mr-2" />
                  Call Emergency
                </Button>
              </a>
            </div>
          </div>

          {/* Right content - Quick search */}
          <div className="bg-card p-6 rounded-lg shadow-lg border">
            <h3 className="text-xl font-semibold mb-4 text-primary">Find a Doctor or Specialty</h3>
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search doctors, specialties..." className="pl-10" />
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90">Search</Button>
            </div>

            {/* Quick links */}
            <div className="mt-6 pt-6 border-t">
              <p className="text-sm text-muted-foreground mb-3">Popular Specialties:</p>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm">
                  Pediatrics
                </Button>
                <Button variant="outline" size="sm">
                  General Medicine
                </Button>
                <Button variant="outline" size="sm">
                  Orthopedics
                </Button>
                <Button variant="outline" size="sm">
                  Emergency
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
