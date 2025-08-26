import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Bone, Stethoscope, Activity, Scissors } from "lucide-react"
import Link from "next/link"

const specialties = [
  {
    id: "gynecology",
    icon: Heart,
    title: "Gynecology",
    description: "Women's health services with compassionate care and advanced treatment options.",
    color: "text-pink-500",
    services: ["Prenatal Care", "Gynecological Surgery", "Family Planning", "Menopause Care"],
    doctors: 1,
  },
  {
    id: "orthopedics",
    icon: Bone,
    title: "Orthopedics",
    description: "Bone, joint, and muscle care with modern treatment options and surgical expertise.",
    color: "text-orange-500",
    services: ["Joint Replacement", "Fracture Care", "Sports Injuries", "Spine Disorders"],
    doctors: 1,
  },
  {
    id: "general-surgery",
    icon: Stethoscope,
    title: "General Surgery",
    description: "Comprehensive surgical care across common procedures.",
    color: "text-green-600",
    services: ["Laparoscopic Surgery", "Hernia Repair", "GI Surgery", "Trauma Surgery"],
    doctors: 1,
  },
  {
    id: "cardiology",
    icon: Activity,
    title: "Cardiology",
    description: "Heart care services with advanced cardiac diagnostics and treatment options.",
    color: "text-red-600",
    services: ["Heart Check-ups", "ECG", "Preventive Cardiology", "Heart Failure Care"],
    doctors: 1,
  },
  {
    id: "operation-theatre",
    icon: Scissors,
    title: "Operation Theatre",
    description: "Dedicated OT for gynecology and orthopedic procedures.",
    color: "text-sky-600",
    services: ["Laminar Air Flow", "Advanced Anaesthesia", "C-Section", "Arthroscopy"],
    doctors: 1,
  },
]

export function SpecialtiesGrid() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {specialties.map((specialty) => {
        const IconComponent = specialty.icon
        return (
          <Card key={specialty.id} className="hover:shadow-lg transition-shadow group">
            <CardHeader className="pb-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-full">
                  <IconComponent className={`h-8 w-8 ${specialty.color}`} />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-xl group-hover:text-primary transition-colors mb-2">
                    {specialty.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{specialty.description}</p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2 text-sm">Key Services:</h4>
                <div className="grid grid-cols-2 gap-1">
                  {specialty.services.slice(0, 4).map((service, index) => (
                    <div key={index} className="flex items-center gap-1 text-xs text-muted-foreground">
                      <div className="w-1 h-1 bg-accent rounded-full" />
                      <span>{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t">
                <span className="text-sm text-muted-foreground">{specialty.doctors} Doctors</span>
                <Link href={`/specialties/${specialty.id}`}>
                  <Button
                    variant="outline"
                    size="sm"
                    className="group-hover:bg-accent group-hover:text-accent-foreground transition-colors bg-transparent"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
