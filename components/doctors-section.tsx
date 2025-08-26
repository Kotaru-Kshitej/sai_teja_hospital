import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Star } from "lucide-react"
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
    availability: "Mon-Sat",
  },
  {
    id: "dr-k-chandrasekar-rao",
    name: "Dr. K. Chandrasekar Rao",
    specialty: "Orthopedics",
    experience: "20+ years",
    image: "/orthopedic-doctor.png",
    languages: ["English", "Telugu", "Hindi"],
    rating: 4.8,
    availability: "Mon-Sat",
  },
  {
    id: "dr-vidya-sagar-rao",
    name: "Dr. Vidya Sagar Rao",
    specialty: "General Surgery",
    experience: "18+ years",
    image: "/general-surgeon.png",
    languages: ["English", "Telugu", "Hindi"],
    rating: 4.7,
    availability: "Mon-Sat",
  },
  {
    id: "dr-suri",
    name: "Dr. Suri",
    specialty: "Anaesthesiology",
    experience: "12+ years",
    image: "/anaesthetist-doctor.png",
    languages: ["English", "Telugu", "Hindi"],
    rating: 4.8,
    availability: "Mon-Sat",
  },
  {
    id: "dr-satish",
    name: "Dr. Satish",
    specialty: "Cardiology",
    experience: "14+ years",
    image: "/cardiologist-doctor.png",
    languages: ["English", "Telugu", "Hindi"],
    rating: 4.9,
    availability: "Mon-Sat",
  },
]

export function DoctorsSection() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Expert Doctors</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Meet our experienced medical professionals dedicated to providing you with the highest quality healthcare.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doctor) => (
            <Card key={doctor.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4">
                  <img
                    src={doctor.image || "/placeholder.svg"}
                    alt={doctor.name}
                    className="w-24 h-24 rounded-full object-cover mx-auto"
                  />
                </div>
                <h3 className="font-semibold text-lg text-primary">{doctor.name}</h3>
                <Badge variant="secondary" className="mx-auto w-fit">
                  {doctor.specialty}
                </Badge>
              </CardHeader>
              <CardContent className="text-center space-y-3">
                <div className="flex items-center justify-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{doctor.rating}</span>
                </div>
                <p className="text-sm text-muted-foreground">{doctor.experience} Experience</p>
                <p className="text-sm text-muted-foreground">Available: {doctor.availability}</p>
                <div className="flex flex-wrap gap-1 justify-center">
                  {doctor.languages.map((lang, langIndex) => (
                    <Badge key={langIndex} variant="outline" className="text-xs">
                      {lang}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2 pt-2">
                  <Link href={`/doctors/${doctor.id}`} className="flex-1">
                    <Button size="sm" variant="outline" className="w-full bg-transparent">
                      View Profile
                    </Button>
                  </Link>
                  <Link href="/appointments" className="flex-1">
                    <Button size="sm" className="w-full bg-accent hover:bg-accent/90">
                      <Calendar className="h-4 w-4 mr-1" />
                      Book
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/doctors">
            <Button variant="outline" size="lg">
              View All Doctors
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
