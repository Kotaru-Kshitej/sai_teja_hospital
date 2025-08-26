import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Target, Eye, Heart } from "lucide-react"

export function MissionVision() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Our Mission & Vision</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Guided by our core values, we strive to make quality healthcare accessible to everyone in our community.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto mb-4 p-3 bg-accent/10 rounded-full w-fit">
                <Target className="h-8 w-8 text-accent" />
              </div>
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                To provide compassionate, high-quality healthcare services that improve the health and well-being of our
                community through excellence in patient care, medical education, and community service.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                <Eye className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>Our Vision</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                To be the leading healthcare provider in the region, recognized for our commitment to patient safety,
                clinical excellence, and innovative medical practices that set new standards in healthcare delivery.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto mb-4 p-3 bg-red-100 rounded-full w-fit">
                <Heart className="h-8 w-8 text-red-500" />
              </div>
              <CardTitle>Our Values</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Compassion, Integrity, Excellence, Respect, and Innovation guide everything we do. We treat every
                patient with dignity and provide care that we would want for our own families.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
