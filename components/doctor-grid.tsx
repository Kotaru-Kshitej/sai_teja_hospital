import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Star, Clock, MapPin } from "lucide-react"
import Link from "next/link"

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
  },
]

export function DoctorGrid() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {doctors.map((doctor) => (
        <Card key={doctor.id} className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-4">
            <div className="flex items-start gap-4">
              <img
                src={doctor.image || "/placeholder.svg"}
                alt={doctor.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-lg text-primary">{doctor.name}</h3>
                <Badge variant="secondary" className="mb-2">
                  {doctor.specialty}
                </Badge>
                <div className="flex items-center gap-1 mb-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{doctor.rating}</span>
                  <span className="text-sm text-muted-foreground">({doctor.reviews} reviews)</span>
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-3">
            <div className="text-sm space-y-1">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{doctor.experience} Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>
                  {doctor.availability} • {doctor.timings}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs">{doctor.hospital}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1">
              {doctor.languages.map((lang, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {lang}
                </Badge>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="font-semibold text-accent">{doctor.consultationFee}</span>
              <div className="flex gap-2">
                <Link href={`/doctors/${doctor.id}`}>
                  <Button size="sm" variant="outline">
                    View Profile
                  </Button>
                </Link>
                <Button size="sm" className="bg-accent hover:bg-accent/90">
                  <Calendar className="h-4 w-4 mr-1" />
                  Book
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
