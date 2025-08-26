import { Header } from "@/components/header"
import { ContactInfo } from "@/components/contact-info"
import { ContactForm } from "@/components/contact-form"
import { LocationMap } from "@/components/location-map"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Contact Us - Sai Teja Hospitals",
  description:
    "Get in touch with Sai Teja Hospitals. Find our location, contact information, and directions to our hospital in Miyapur, Hyderabad.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Page Header */}
      <section className="bg-primary/5 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">Contact Us</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're here to help you with any questions or concerns. Reach out to us through any of the following
              methods or visit us at our hospital.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <ContactInfo />
              <LocationMap />
            </div>

            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
