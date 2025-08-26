import { Header } from "@/components/header"
import { AppointmentForm } from "@/components/appointment-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, Phone, MapPin } from "lucide-react"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Book Appointment - Sai Teja Hospitals",
  description:
    "Book your appointment online at Sai Teja Hospitals, Miyapur. Choose from our experienced doctors and convenient time slots.",
}

export default function AppointmentsPage() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Page Header */}
      <section className="bg-primary/5 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">Book an Appointment</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Schedule your consultation with our experienced medical professionals. We're here to provide you with
              quality healthcare services.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Appointment Form */}
            <div className="lg:col-span-2">
              <AppointmentForm />
            </div>

            {/* Sidebar Information */}
            <div className="space-y-6">
              {/* Contact Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3 text-black">
                    <Phone className="h-5 w-5 text-accent" />
                    <div>
                      <div className="font-medium">Emergency</div>
                      <div className="text-sm text-muted-foreground">+91 98765 43210</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-accent" />
                    <div>
                      <div className="font-medium">Location</div>
                      <div className="text-sm text-muted-foreground">Near Old Police Station, Miyapur</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-accent" />
                    <div>
                      <div className="font-medium">Hours</div>
                      <div className="text-sm text-muted-foreground">24×7 Emergency Care</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Need Immediate Help?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    For urgent medical concerns, please contact us directly or visit our emergency department.
                  </p>
                  <div className="space-y-2">
                    <a
                      href="tel:+919876543210"
                      className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      Emergency Call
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

              {/* Appointment Guidelines */}
              <Card>
                <CardHeader>
                  <CardTitle>Appointment Guidelines</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm space-y-2 text-black">
                    <li className="flex items-start gap-2">
                      <div className="w-1 h-1 bg-accent rounded-full mt-2" />
                      <span>Please arrive 15 minutes before your scheduled appointment</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1 h-1 bg-accent rounded-full mt-2" />
                      <span>Bring your ID proof and insurance card if applicable</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1 h-1 bg-accent rounded-full mt-2" />
                      <span>Carry any previous medical reports or prescriptions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1 h-1 bg-accent rounded-full mt-2" />
                      <span>Cancellations should be made at least 2 hours in advance</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  )
}
