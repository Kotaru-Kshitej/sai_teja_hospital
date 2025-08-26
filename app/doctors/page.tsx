import { Header } from "@/components/header"
import { DoctorFilters } from "@/components/doctor-filters"
import { DoctorGrid } from "@/components/doctor-grid"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Our Doctors - Sai Teja Hospitals",
  description:
    "Meet our experienced doctors specializing in various medical fields. Book appointments with qualified healthcare professionals in Miyapur, Hyderabad.",
}

export default function DoctorsPage() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Page Header */}
      <section className="bg-primary/5 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Medical Team</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Meet our experienced doctors who are committed to providing exceptional healthcare services with
              compassion and expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Filters and Doctor Grid */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <DoctorFilters />
          <DoctorGrid />
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  )
}
