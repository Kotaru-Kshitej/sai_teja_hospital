import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { SpecialtiesSection } from "@/components/specialties-section"
import { DoctorsSection } from "@/components/doctors-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <SpecialtiesSection />
      <DoctorsSection />
      <Footer />
    </main>
  )
}
