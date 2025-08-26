import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Calendar, Star, Clock, MapPin, Phone, Award, Users, BookOpen } from "lucide-react"
import Link from "next/link"

interface Doctor {
  id: string
  name: string
  specialty: string
  experience: string
  image: string
  languages: string[]
  rating: number
  reviews: number
  availability: string
  timings: string
  consultationFee: string
  education: string
  hospital: string
  bio: string
  specializations: string[]
  awards: string[]
  memberships: string[]
}

interface DoctorProfileProps {
  doctor: Doctor
}

export function DoctorProfile({ doctor }: DoctorProfileProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Profile */}
        <div className="lg:col-span-2 space-y-6">
          {/* Doctor Header */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <img
                  src={doctor.image || "/placeholder.svg"}
                  alt={doctor.name}
                  className="w-32 h-32 rounded-full object-cover mx-auto md:mx-0"
                />
                <div className="flex-1 text-center md:text-left">
                  <h1 className="text-3xl font-bold text-primary mb-2">{doctor.name}</h1>
                  <Badge variant="secondary" className="mb-3 text-base px-3 py-1">
                    {doctor.specialty}
                  </Badge>

                  <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{doctor.rating}</span>
                    <span className="text-muted-foreground">({doctor.reviews} reviews)</span>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-center md:justify-start gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{doctor.experience} Experience</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{doctor.hospital}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4 justify-center md:justify-start">
                    {doctor.languages.map((lang, index) => (
                      <Badge key={index} variant="outline">
                        {lang}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* About */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                About Dr. {doctor.name.split(" ").pop()}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{doctor.bio}</p>
            </CardContent>
          </Card>

          {/* Education & Qualifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Education & Qualifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-medium">{doctor.education}</p>
            </CardContent>
          </Card>

          {/* Specializations */}
          <Card>
            <CardHeader>
              <CardTitle>Areas of Expertise</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-2">
                {doctor.specializations.map((spec, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Awards & Recognition */}
          {doctor.awards.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Awards & Recognition
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {doctor.awards.map((award, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-yellow-500" />
                      <span>{award}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Professional Memberships */}
          {doctor.memberships.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Professional Memberships</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {doctor.memberships.map((membership, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span>{membership}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar - Appointment Booking */}
        <div className="space-y-6">
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle>Book Appointment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-accent mb-1">{doctor.consultationFee}</div>
                <div className="text-sm text-muted-foreground">Consultation Fee</div>
              </div>

              <Separator />

              <div className="space-y-3">
                <div>
                  <div className="font-medium mb-1">Availability</div>
                  <div className="text-sm text-muted-foreground">{doctor.availability}</div>
                </div>
                <div>
                  <div className="font-medium mb-1">Timings</div>
                  <div className="text-sm text-muted-foreground">{doctor.timings}</div>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <Link href="/appointments">
                  <Button className="w-full bg-accent hover:bg-accent/90" size="lg">
                    <Calendar className="h-5 w-5 mr-2" />
                    Book Appointment
                  </Button>
                </Link>
                <a href="tel:+919876543210">
                  <Button variant="outline" className="w-full bg-transparent" size="lg">
                    <Phone className="h-5 w-5 mr-2" />
                    Call Now
                  </Button>
                </a>
              </div>

              <div className="text-xs text-muted-foreground text-center">
                Available for online consultation and in-person visits
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
