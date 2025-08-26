import { Header } from "@/components/header"
import { SpecialtiesGrid } from "@/components/specialties-grid"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Medical Specialties - Sai Teja Hospitals",
  description:
    "Explore our comprehensive medical specialties including Pediatrics, General Medicine, Orthopedics, Gynecology, and Emergency Care at Sai Teja Hospitals, Miyapur.",
}

export default function SpecialtiesPage() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Page Header */}
      <section className="bg-primary/5 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Medical Specialties</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive healthcare services across multiple specialties with state-of-the-art facilities and
              experienced medical professionals dedicated to your well-being.
            </p>
          </div>
        </div>
      </section>

      {/* Specialties Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <SpecialtiesGrid />
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  )
}
