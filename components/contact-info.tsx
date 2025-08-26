import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Clock, Mail, Car, Bus } from "lucide-react"
import Link from "next/link"

export function ContactInfo() {
  return (
    <div className="space-y-6">
      {/* Main Contact Info */}
      <Card>
        <CardHeader>
          <CardTitle>Get in Touch</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-accent mt-1" />
            <div>
              <div className="font-medium">Address</div>
              <div className="text-sm text-muted-foreground">
                Near Old Police Station, Miyapur
                <br />
                Hyderabad, Telangana 500049
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 text-accent" />
            <div>
              <div className="font-medium">Emergency & Appointments</div>
              <div className="text-sm text-muted-foreground">91 9573026869</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-accent" />
            <div>
              <div className="font-medium">Email</div>
              <div className="text-sm text-muted-foreground">info@saitejahospitals.com</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="h-5 w-5 text-accent mt-1" />
            <div>
              <div className="font-medium">Operating Hours</div>
              <div className="text-sm text-muted-foreground">
                Emergency: 24×7
                <br />
                OPD: Mon-Sat, 9:00 AM - 8:00 PM
                <br />
                Sunday: Emergency Only
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <a href="tel:+919876543210">
              <Button className="w-full bg-red-500 hover:bg-red-600">
                <Phone className="h-4 w-4 mr-2" />
                Emergency
              </Button>
            </a>
            <a href="https://wa.me/919876543210">
              <Button className="w-full bg-green-500 hover:bg-green-600">WhatsApp</Button>
            </a>
          </div>
          <Button className="w-full bg-accent hover:bg-accent/90">
            <Link href="/appointments" className="block">
              Book Appointment
            </Link>
          </Button>
        </CardContent>
      </Card>

      {/* Directions */}
      <Card>
        <CardHeader>
          <CardTitle>How to Reach Us</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3">
            <Car className="h-5 w-5 text-accent mt-1" />
            <div>
              <div className="font-medium">By Car</div>
              <div className="text-sm text-muted-foreground">
                Located on the main road near Old Police Station. Parking available on premises.
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Bus className="h-5 w-5 text-accent mt-1" />
            <div>
              <div className="font-medium">By Public Transport</div>
              <div className="text-sm text-muted-foreground">
                Miyapur Metro Station - 2 km
                <br />
                Bus stops: Miyapur Bus Stand, Old Police Station
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
