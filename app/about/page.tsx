import { Header } from "@/components/header"
import { AboutHero } from "@/components/about-hero"
import { MissionVision } from "@/components/mission-vision"
import { LeadershipTeam } from "@/components/leadership-team"
import { CertificationsSection } from "@/components/certifications-section"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "About Us - Sai Teja Hospitals",
  description:
    "Learn about Sai Teja Hospitals - our mission, vision, leadership team, and commitment to providing quality healthcare in Miyapur, Hyderabad.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <AboutHero />
      <MissionVision />
      <LeadershipTeam />
      <CertificationsSection />
      <Footer />
    </main>
  )
}
