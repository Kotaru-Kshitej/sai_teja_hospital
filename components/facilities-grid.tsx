import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Scissors, Pill, Microscope, Bed, Zap } from "lucide-react"

const facilities = [
  
  {
    icon: Scissors,
    title: "Operation Theaters",
    description: "Modern surgical suites equipped with latest technology for various surgical procedures.",
    image: "/modern-hospital-operation-theater.png",
    features: ["Laminar Air Flow", "Advanced Anesthesia", "Surgical Equipment", "Emergency Surgery"],
    capacity: "4 Theaters",
    color: "text-green-500",
  },
  {
    icon: Microscope,
    title: "Diagnostic Center",
    description: "Comprehensive diagnostic services with latest equipment and quick reporting.",
    image: "/hospital-diagnostic-lab.png",
    features: ["Lab Tests", "Radiology", "ECG", "Ultrasound", "CT Scan", "X-Ray"],
    capacity: "Full Service",
    color: "text-purple-500",
  },
  {
    icon: Pill,
    title: "24×7 Pharmacy",
    description: "In-house pharmacy with wide range of medications and medical supplies.",
    image: "/hospital-pharmacy.png",
    features: ["24×7 Service", "Wide Range", "Quality Assured", "Emergency Medicines"],
    capacity: "Always Open",
    color: "text-orange-500",
  },
  {
    icon: Bed,
    title: "Patient Rooms",
    description: "Comfortable and hygienic patient rooms with modern amenities for recovery.",
    image: "/hospital-patient-room.png",
    features: ["AC Rooms", "Attached Bathroom", "TV & WiFi", "Attendant Facility"],
    capacity: "50 Beds",
    color: "text-teal-500",
  },
  {
    icon: Zap,
    title: "Emergency Department",
    description: "24×7 emergency services with trauma care and rapid response capabilities.",
    image: "/hospital-emergency-department.png",
    features: ["24×7 Service", "Trauma Care", "Ambulance", "Rapid Response"],
    capacity: "Always Ready",
    color: "text-red-600",
  },
  
]

export function FacilitiesGrid() {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">World-Class Medical Facilities</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Our hospital is equipped with modern medical facilities and advanced technology to provide comprehensive
          healthcare services.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {facilities.map((facility, index) => {
          const IconComponent = facility.icon
          return (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video relative">
                <img
                  src={facility.image || "/placeholder.svg"}
                  alt={facility.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <div className="p-2 bg-white/90 rounded-full">
                    <IconComponent className={`h-6 w-6 ${facility.color}`} />
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge variant="secondary" className="bg-white/90">
                    {facility.capacity}
                  </Badge>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-xl">{facility.title}</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{facility.description}</p>

                <div>
                  <h4 className="font-medium mb-2">Key Features:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {facility.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2 text-sm">
                        <div className="w-1 h-1 bg-accent rounded-full" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
