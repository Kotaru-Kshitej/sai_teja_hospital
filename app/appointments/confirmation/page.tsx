import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Calendar, Phone, MapPin } from "lucide-react"
import Link from "next/link"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Appointment Confirmed - Sai Teja Hospitals",
  description: "Your appointment has been successfully booked at Sai Teja Hospitals.",
}

export default function AppointmentConfirmationPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            {/* Success Message */}
            <Card className="mb-8">
              <CardContent className="text-center py-8">
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <h1 className="text-2xl font-bold text-primary mb-2">Appointment Confirmed!</h1>
                <p className="text-muted-foreground">
                  Thank you for booking with Sai Teja Hospitals. Your appointment request has been received and will be
                  confirmed shortly.
                </p>
              </CardContent>
            </Card>

            {/* Appointment Details */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Appointment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-accent" />
                    <div>
                      <div className="font-medium">Date & Time</div>
                      <div className="text-sm text-muted-foreground">Will be confirmed via call</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-accent" />
                    <div>
                      <div className="font-medium">Location</div>
                      <div className="text-sm text-muted-foreground">Sai Teja Hospitals, Miyapur</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Next Steps */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>What Happens Next?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                      1
                    </div>
                    <div>
                      <div className="font-medium">Confirmation Call</div>
                      <div className="text-sm text-muted-foreground">
                        Our team will call you within 2 hours to confirm your appointment time and provide any
                        additional instructions.
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                      2
                    </div>
                    <div>
                      <div className="font-medium">Prepare for Visit</div>
                      <div className="text-sm text-muted-foreground">
                        Bring your ID, insurance card (if applicable), and any previous medical reports.
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                      3
                    </div>
                    <div>
                      <div className="font-medium">Visit Hospital</div>
                      <div className="text-sm text-muted-foreground">
                        Arrive 15 minutes early for registration and check-in procedures.
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Need to Make Changes?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  If you need to reschedule or cancel your appointment, please contact us at least 2 hours in advance.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="tel:+919876543210"
                    className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-md transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    Call Hospital
                  </a>
                  <a
                    href="https://wa.me/919876543210"
                    className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md transition-colors"
                  >
                    WhatsApp
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button variant="outline" size="lg">
                  Back to Home
                </Button>
              </Link>
              <Link href="/appointments">
                <Button className="bg-accent hover:bg-accent/90" size="lg">
                  Book Another Appointment
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
