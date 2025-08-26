export function AboutHero() {
  return (
    <section className="py-16 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-3xl md:text-4xl font-bold text-primary">About Sai Teja Hospitals</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Established with a vision to provide accessible, quality healthcare to the community of Miyapur and
              surrounding areas, Sai Teja Hospitals has been serving patients with dedication and compassion.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our hospital combines modern medical technology with experienced healthcare professionals to deliver
              comprehensive medical services. We believe in treating not just the illness, but caring for the whole
              person with dignity and respect.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">24×7</div>
                <div className="text-sm text-muted-foreground">Emergency Care</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">50+</div>
                <div className="text-sm text-muted-foreground">Bed Capacity</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">15+</div>
                <div className="text-sm text-muted-foreground">Specialties</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="/hospital-building-exterior.png"
              alt="Sai Teja Hospitals Building"
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
