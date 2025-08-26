"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Bone, Stethoscope, Activity, Scissors } from "lucide-react"

const specialties = [
  {
    icon: Heart,
    title: "Gynecology",
    description: "Women's health services with compassionate care",
    color: "text-pink-500",
    wikiUrl: "https://en.wikipedia.org/wiki/Gynaecology",
  },
  {
    icon: Bone,
    title: "Orthopedics",
    description: "Bone, joint, and muscle care with modern treatment options",
    color: "text-orange-500",
    wikiUrl: "https://en.wikipedia.org/wiki/Orthopedic_surgery",
  },
  {
    icon: Stethoscope,
    title: "General Surgery",
    description: "Comprehensive surgical care across common procedures",
    color: "text-green-600",
    wikiUrl: "https://en.wikipedia.org/wiki/General_surgery",
  },
  {
    icon: Activity,
    title: "Cardiology",
    description: "Cardiac care with diagnostics and preventive programs",
    color: "text-red-600",
    wikiUrl: "https://en.wikipedia.org/wiki/Cardiology",
  },
  {
    icon: Scissors,
    title: "Operation Theatre",
    description: "Dedicated OT for gynecology and orthopedic procedures",
    color: "text-sky-600",
    wikiUrl: "https://en.wikipedia.org/wiki/Operating_theater",
  },
]

export function SpecialtiesSection() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Centres of Excellence</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our specialized departments provide comprehensive care with state-of-the-art facilities and experienced
            medical professionals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialties.map((specialty, index) => {
            const IconComponent = specialty.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer group">
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-3 bg-accent/10 rounded-full w-fit">
                    <IconComponent className={`h-8 w-8 ${specialty.color}`} />
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {specialty.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-muted-foreground mb-4">{specialty.description}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="group-hover:bg-accent group-hover:text-accent-foreground transition-colors bg-transparent"
                    onClick={() => window.open(specialty.wikiUrl, "_blank")}
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
