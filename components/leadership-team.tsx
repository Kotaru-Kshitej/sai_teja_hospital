import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const leadership = [
  {
    name: "Dr. Sai Teja Reddy",
    position: "Chief Medical Officer & Founder",
    image: "/hospital-cmo-doctor.png",
    qualifications: "MBBS, MD, FACS",
    experience: "25+ years",
    bio: "Dr. Sai Teja Reddy founded the hospital with a vision to provide quality healthcare to the community. He brings over 25 years of medical experience and leadership.",
  },
  {
    name: "Mrs. Lakshmi Reddy",
    position: "Hospital Administrator",
    image: "/hospital-administrator.png",
    qualifications: "MBA Healthcare Management",
    experience: "15+ years",
    bio: "Mrs. Lakshmi Reddy oversees the hospital operations and ensures smooth functioning of all departments with her extensive healthcare management experience.",
  },
  {
    name: "Dr. Venkat Rao",
    position: "Head of Emergency Services",
    image: "/emergency-department-head.png",
    qualifications: "MBBS, MD Emergency Medicine",
    experience: "18+ years",
    bio: "Dr. Venkat Rao leads our emergency department, ensuring 24×7 critical care services with rapid response and expert medical intervention.",
  },
]

export function LeadershipTeam() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Our Leadership Team</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Meet the experienced professionals who lead our hospital with dedication, expertise, and a commitment to
            excellence in healthcare.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {leadership.map((leader, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto mb-4">
                  <img
                    src={leader.image || "/placeholder.svg"}
                    alt={leader.name}
                    className="w-32 h-32 rounded-full object-cover mx-auto"
                  />
                </div>
                <CardTitle className="text-xl">{leader.name}</CardTitle>
                <p className="text-accent font-medium">{leader.position}</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <div className="font-medium">{leader.qualifications}</div>
                  <div className="text-muted-foreground">{leader.experience} Experience</div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{leader.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
