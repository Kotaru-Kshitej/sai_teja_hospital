import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Calendar, Users, CheckCircle, HelpCircle } from "lucide-react"
import Link from "next/link"

interface Doctor {
  id: string
  name: string
  experience: string
  image: string
}

interface FAQ {
  question: string
  answer: string
}

interface Specialty {
  id: string
  title: string
  description: string
  overview: string
  conditions: string[]
  treatments: string[]
  doctors: Doctor[]
  faqs: FAQ[]
}

interface SpecialtyDetailProps {
  specialty: Specialty
}

export function SpecialtyDetail({ specialty }: SpecialtyDetailProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">{specialty.title}</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{specialty.description}</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{specialty.overview}</p>
            </CardContent>
          </Card>

          {/* Conditions Treated */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Conditions We Treat
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-3">
                {specialty.conditions.map((condition, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                    <span>{condition}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Treatments & Services */}
          <Card>
            <CardHeader>
              <CardTitle>Treatments & Services</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-3">
                {specialty.treatments.map((treatment, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span>{treatment}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Our Doctors */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Our {specialty.title} Specialists
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {specialty.doctors.map((doctor) => (
                  <div key={doctor.id} className="flex items-center gap-4 p-4 border rounded-lg">
                    <img
                      src={doctor.image || "/placeholder.svg"}
                      alt={doctor.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-primary">{doctor.name}</h4>
                      <p className="text-sm text-muted-foreground">{doctor.experience} Experience</p>
                      <div className="flex gap-2 mt-2">
                        <Link href={`/doctors/${doctor.id}`}>
                          <Button size="sm" variant="outline">
                            View Profile
                          </Button>
                        </Link>
                        <Link href="/appointments">
                          <Button size="sm" className="bg-accent hover:bg-accent/90">
                            Book Now
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* FAQs */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HelpCircle className="h-5 w-5" />
                Frequently Asked Questions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {specialty.faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle>Book an Appointment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Schedule your consultation with our {specialty.title.toLowerCase()} specialists.
              </p>

              <div className="space-y-3">
                <Link href="/appointments">
                  <Button className="w-full bg-accent hover:bg-accent/90" size="lg">
                    <Calendar className="h-5 w-5 mr-2" />
                    Book Appointment
                  </Button>
                </Link>
                <a href="tel:+919876543210">
                  <Button variant="outline" className="w-full bg-transparent" size="lg">
                    Call Now
                  </Button>
                </a>
              </div>

              <div className="text-xs text-muted-foreground text-center">
                Available for consultation Monday to Saturday
              </div>
            </CardContent>
          </Card>

          {/* Quick Info */}
          <Card>
            <CardHeader>
              <CardTitle>Department Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Specialists</span>
                <Badge variant="secondary">{specialty.doctors.length}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Services</span>
                <Badge variant="secondary">{specialty.treatments.length}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Availability</span>
                <Badge variant="outline">24/7 Emergency</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Related Specialties */}
          <Card>
            <CardHeader>
              <CardTitle>Related Specialties</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Link href="/specialties/general-medicine" className="block text-sm text-primary hover:underline">
                  General Medicine
                </Link>
                <Link href="/specialties/emergency-care" className="block text-sm text-primary hover:underline">
                  Emergency Care
                </Link>
                <Link href="/specialties/diagnostics" className="block text-sm text-primary hover:underline">
                  Diagnostics
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
