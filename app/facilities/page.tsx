import { Header } from "@/components/header"
import { FacilitiesGrid } from "@/components/facilities-grid"
import { EquipmentSection } from "@/components/equipment-section"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Facilities & Services - Sai Teja Hospitals",
  description:
    "Explore our medical facilities including Operation Theatres, Diagnostics, Pharmacy, Patient Rooms, and Emergency Department at Sai Teja Hospitals, Miyapur.",
}

export default function FacilitiesPage() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Page Header */}
      <section className="bg-primary/5 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Facilities & Services</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              State-of-the-art medical facilities and advanced equipment to provide you with the highest quality
              healthcare services in a comfortable and safe environment.
            </p>
          </div>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <FacilitiesGrid />
        </div>
      </section>

      {/* Equipment & Technology */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <EquipmentSection />
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  )
}
