import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Monitor, Zap, Heart, Microscope, Camera, Stethoscope } from "lucide-react"

const equipment = [
  {
    icon: Monitor,
    name: "Patient Monitoring Systems",
    description: "Advanced multi-parameter monitors for continuous patient monitoring",
    specifications: ["ECG", "Blood Pressure", "Oxygen Saturation", "Temperature"],
  },
  {
    icon: Heart,
    name: "Cardiac Care Equipment",
    description: "Comprehensive cardiac monitoring and emergency response equipment",
    specifications: ["Defibrillators", "ECG Machines", "Cardiac Monitors", "Emergency Cart"],
  },
  {
    icon: Microscope,
    name: "Laboratory Equipment",
    description: "State-of-the-art diagnostic and testing equipment for accurate results",
    specifications: ["Automated Analyzers", "Microscopes", "Centrifuges", "Incubators"],
  },
  {
    icon: Camera,
    name: "Imaging Equipment",
    description: "Advanced imaging technology for accurate diagnosis and treatment planning",
    specifications: ["Digital X-Ray", "Ultrasound", "CT Scan", "Portable Imaging"],
  },
  {
    icon: Zap,
    name: "Emergency Equipment",
    description: "Life-saving emergency equipment available 24×7 for critical situations",
    specifications: ["Ventilators", "Crash Cart", "Emergency Drugs", "Oxygen Supply"],
  },
  {
    icon: Stethoscope,
    name: "General Medical Equipment",
    description: "Comprehensive range of medical equipment for routine and specialized care",
    specifications: ["Examination Tools", "Surgical Instruments", "Mobility Aids", "Therapy Equipment"],
  },
]

export function EquipmentSection() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Advanced Medical Equipment</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          We invest in the latest medical technology to ensure accurate diagnosis, effective treatment, and the best
          possible outcomes for our patients.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {equipment.map((item, index) => {
          const IconComponent = item.icon
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-accent/10 rounded-full">
                    <IconComponent className="h-5 w-5 text-accent" />
                  </div>
                  <CardTitle className="text-lg">{item.name}</CardTitle>
                </div>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </CardHeader>

              <CardContent>
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Specifications:</h4>
                  <div className="flex flex-wrap gap-1">
                    {item.specifications.map((spec, specIndex) => (
                      <Badge key={specIndex} variant="outline" className="text-xs">
                        {spec}
                      </Badge>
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
