import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Shield, CheckCircle, Star } from "lucide-react"

const certifications = [
  {
    icon: Award,
    title: "NABH Accreditation",
    description: "National Accreditation Board for Hospitals & Healthcare Providers certification",
    status: "Certified",
    color: "text-green-600",
  },
  {
    icon: Shield,
    title: "ISO 9001:2015",
    description: "Quality Management System certification for healthcare services",
    status: "Certified",
    color: "text-blue-600",
  },
  {
    icon: CheckCircle,
    title: "Infection Control",
    description: "Strict adherence to infection prevention and control protocols",
    status: "Compliant",
    color: "text-purple-600",
  },
  {
    icon: Star,
    title: "Patient Safety",
    description: "Commitment to patient safety standards and continuous improvement",
    status: "Excellence",
    color: "text-orange-600",
  },
]

const awards = [
  "Best Healthcare Provider 2023 - Miyapur Region",
  "Excellence in Patient Care Award 2022",
  "Community Service Recognition 2023",
  "Healthcare Innovation Award 2022",
]

export function CertificationsSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Quality & Certifications</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our commitment to quality healthcare is recognized through various certifications and awards that validate
            our standards of excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {certifications.map((cert, index) => {
            const IconComponent = cert.icon
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto mb-3 p-3 bg-accent/10 rounded-full w-fit">
                    <IconComponent className={`h-6 w-6 ${cert.color}`} />
                  </div>
                  <CardTitle className="text-lg">{cert.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{cert.description}</p>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    {cert.status}
                  </Badge>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Awards Section */}
        <Card>
          <CardHeader>
            <CardTitle className="text-center flex items-center justify-center gap-2">
              <Award className="h-5 w-5 text-accent" />
              Awards & Recognition
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {awards.map((award, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-accent/5 rounded-lg">
                  <Star className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="text-sm">{award}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
