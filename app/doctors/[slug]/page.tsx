import { Header } from "@/components/header"
import { DoctorProfile } from "@/components/doctor-profile"
import { notFound } from "next/navigation"
import { Footer } from "@/components/footer"

// Updated Doctor Data
const doctors = [
  {
    id: "dr-g-srujana",
    name: "Dr. G. Srujana",
    specialty: "Gynaecology",
    experience: "10+ years",
    image: "/gynecologist-doctor.png",
    languages: ["English", "Telugu", "Hindi"],
    rating: 4.9,
    reviews: 112,
    availability: "Mon-Sat",
    timings: "10:00 AM - 5:00 PM",
    consultationFee: "₹600",
    education: "MBBS, MS (Obstetrics & Gynaecology)",
    hospital: "Sai Teja Hospitals, Miyapur",
    bio: "Dr. G. Srujana is a compassionate gynaecologist focused on women’s reproductive health, high‑risk pregnancy care and minimally invasive procedures. She is known for an empathetic, patient‑centric approach across all age groups.",
    specializations: ["High‑Risk Pregnancy Care", "Infertility Treatment", "Laparoscopic Gynaecology", "Adolescent Health"],
    awards: ["Excellence in Women’s Healthcare 2023"],
    memberships: ["FOGSI", "Indian Medical Association"],
  },
  {
    id: "dr-k-chandrasekar-rao",
    name: "Dr. K. Chandrasekar Rao",
    specialty: "Orthopedics",
    experience: "20+ years",
    image: "/orthopedic-doctor.png",
    languages: ["English", "Telugu", "Hindi"],
    rating: 4.8,
    reviews: 156,
    availability: "Mon-Sat",
    timings: "9:00 AM - 6:00 PM",
    consultationFee: "₹700",
    education: "MBBS, MS (Orthopedics)",
    hospital: "Sai Teja Hospitals, Miyapur",
    bio: "Dr. K. Chandrasekar Rao is a highly experienced orthopedist specializing in joint replacement, trauma care and sports injuries. With more than two decades of surgical expertise, he has helped many patients regain mobility and lead active lives.",
    specializations: ["Joint Replacement Surgery", "Sports Injuries", "Spinal Disorders", "Fracture Management"],
    awards: ["Best Orthopedic Surgeon Telangana 2021"],
    memberships: ["Indian Orthopaedic Association", "AO Trauma International"],
  },
  {
    id: "dr-vidya-sagar-rao",
    name: "Dr. Vidya Sagar Rao",
    specialty: "General Surgery",
    experience: "18+ years",
    image: "/general-surgeon.png",
    languages: ["English", "Telugu", "Hindi"],
    rating: 4.7,
    reviews: 134,
    availability: "Mon-Sat",
    timings: "11:00 AM - 6:00 PM",
    consultationFee: "₹650",
    education: "MBBS, MS (General Surgery)",
    hospital: "Sai Teja Hospitals, Miyapur",
    bio: "Dr. Vidya Sagar Rao is a skilled general surgeon with extensive experience in complex procedures. His expertise spans gastrointestinal surgery, laparoscopic operations and emergency trauma care.",
    specializations: ["Laparoscopic Surgery", "Gastrointestinal Surgery", "Hernia Repair", "Trauma Surgery"],
    awards: ["Excellence in Surgery Award 2022"],
    memberships: ["Association of Surgeons of India", "Indian Medical Association"],
  },
  {
    id: "dr-suri",
    name: "Dr. Suri",
    specialty: "Anaesthesiology",
    experience: "12+ years",
    image: "/anaesthetist-doctor.png",
    languages: ["English", "Telugu", "Hindi"],
    rating: 4.8,
    reviews: 89,
    availability: "Mon-Sat",
    timings: "On Appointment Basis",
    consultationFee: "₹500",
    education: "MBBS, MD (Anaesthesiology)",
    hospital: "Sai Teja Hospitals, Miyapur",
    bio: "Dr. Suri is an experienced anaesthesiologist who plays a critical role in surgical and emergency care. He specializes in pain management, perioperative monitoring and critical care support, ensuring patient safety during procedures.",
    specializations: ["General Anesthesia", "Regional Anesthesia", "Critical Care", "Pain Management"],
    awards: ["Patient Safety Excellence Award 2021"],
    memberships: ["Indian Society of Anaesthesiologists"],
  },
  {
    id: "dr-satish",
    name: "Dr. Satish",
    specialty: "Cardiology",
    experience: "14+ years",
    image: "/cardiologist-doctor.png",
    languages: ["English", "Telugu", "Hindi"],
    rating: 4.9,
    reviews: 178,
    availability: "Mon-Sat",
    timings: "10:00 AM - 7:00 PM",
    consultationFee: "₹800",
    education: "MBBS, MD (Internal Medicine), DM (Cardiology)",
    hospital: "Sai Teja Hospitals, Miyapur",
    bio: "Dr. Satish is a dedicated cardiologist specializing in preventive cardiology, interventional procedures, and heart failure management. He is committed to improving cardiac health outcomes with advanced diagnostics and personalized treatments.",
    specializations: ["Preventive Cardiology", "Angioplasty & Stenting", "Heart Failure Management", "Cardiac Imaging"],
    awards: ["Best Young Cardiologist Award 2020"],
    memberships: ["Cardiological Society of India", "Indian Medical Association"],
  },
]

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const doctor = doctors.find((d) => d.id === params.slug)

  if (!doctor) {
    return {
      title: "Doctor Not Found - Sai Teja Hospitals",
    }
  }

  return {
    title: `${doctor.name} - ${doctor.specialty} | Sai Teja Hospitals`,
    description: `Book appointment with ${doctor.name}, experienced ${doctor.specialty} specialist with ${doctor.experience} experience at Sai Teja Hospitals, Miyapur.`,
  }
}

export default function DoctorProfilePage({ params }: { params: { slug: string } }) {
  const doctor = doctors.find((d) => d.id === params.slug)

  if (!doctor) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <Header />
      <DoctorProfile doctor={doctor} />
      <Footer />
    </main>
  )
}
