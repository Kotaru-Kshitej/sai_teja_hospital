import { Header } from "@/components/header"
import { SpecialtyDetail } from "@/components/specialty-detail"
import { notFound } from "next/navigation"
import { Footer } from "@/components/footer"

// Mock data - in real app this would come from a database
const specialties = [
  {
    id: "pediatrics",
    title: "Pediatrics",
    description: "Comprehensive child healthcare from newborn to adolescent with specialized pediatric care.",
    overview:
      "Our Pediatrics department provides comprehensive healthcare services for children from birth through adolescence. We focus on preventive care, early detection of health issues, and providing a comfortable, child-friendly environment for both patients and families.",
    conditions: [
      "Common childhood illnesses",
      "Growth and development issues",
      "Respiratory infections",
      "Digestive problems",
      "Skin conditions",
      "Behavioral concerns",
      "Nutritional deficiencies",
      "Vaccination and immunization",
    ],
    treatments: [
      "Routine health check-ups",
      "Vaccination programs",
      "Growth monitoring",
      "Nutritional counseling",
      "Developmental assessments",
      "Treatment of acute illnesses",
      "Management of chronic conditions",
      "Emergency pediatric care",
    ],
    doctors: [],
    faqs: [
      {
        question: "At what age should I bring my child for their first check-up?",
        answer:
          "We recommend the first check-up within the first week after birth, followed by regular visits as per the pediatric schedule.",
      },
      {
        question: "Do you provide vaccination services?",
        answer:
          "Yes, we provide complete vaccination programs following the Indian Academy of Pediatrics immunization schedule.",
      },
      {
        question: "What should I do if my child has a fever?",
        answer:
          "For high fever or persistent symptoms, please contact our emergency services immediately. For routine concerns, schedule an appointment.",
      },
    ],
  },
  {
    id: "general-medicine",
    title: "General Medicine",
    description: "Primary healthcare for adults with focus on preventive care and chronic disease management.",
    overview:
      "Our General Medicine department serves as the first point of contact for adult patients, providing comprehensive primary healthcare services. We focus on preventive care, early diagnosis, and management of common medical conditions.",
    conditions: [
      "Diabetes mellitus",
      "Hypertension",
      "Respiratory infections",
      "Digestive disorders",
      "Thyroid disorders",
      "Arthritis and joint pain",
      "Skin conditions",
      "Mental health concerns",
    ],
    treatments: [
      "Comprehensive health screenings",
      "Chronic disease management",
      "Preventive care programs",
      "Lifestyle counseling",
      "Medication management",
      "Health education",
      "Vaccination for adults",
      "Emergency medical care",
    ],
    doctors: [],
    faqs: [
      {
        question: "How often should I get a health check-up?",
        answer:
          "We recommend annual health check-ups for adults, or more frequently if you have chronic conditions or risk factors.",
      },
      {
        question: "Do you provide diabetes management?",
        answer:
          "Yes, we offer comprehensive diabetes care including monitoring, medication management, and lifestyle counseling.",
      },
      {
        question: "Can I get my blood pressure checked without an appointment?",
        answer:
          "Yes, we offer walk-in services for basic health checks including blood pressure monitoring during our operating hours.",
      },
    ],
  },
]

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const specialty = specialties.find((s) => s.id === params.slug)

  if (!specialty) {
    return {
      title: "Specialty Not Found - Sai Teja Hospitals",
    }
  }

  return {
    title: `${specialty.title} - Sai Teja Hospitals`,
    description: `${specialty.description} Expert ${specialty.title.toLowerCase()} care at Sai Teja Hospitals, Miyapur, Hyderabad.`,
  }
}

export default function SpecialtyPage({ params }: { params: { slug: string } }) {
  const specialty = specialties.find((s) => s.id === params.slug)

  if (!specialty) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <Header />
      <SpecialtyDetail specialty={specialty} />
      <Footer />
    </main>
  )
}
