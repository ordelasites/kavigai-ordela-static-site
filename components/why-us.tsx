import { Utensils, Wheat, ShieldCheck, Users, Sparkles } from "lucide-react"

const reasons = [
  {
    icon: Utensils,
    title: "Traditional Preparation Methods",
    description: "We use age-old techniques passed down through generations, ensuring authentic taste in every product.",
  },
  {
    icon: Wheat,
    title: "High-Quality Native Ingredients",
    description: "Only the finest locally-sourced, native ingredients make it into our products for unmatched purity.",
  },
  {
    icon: ShieldCheck,
    title: "No Unnecessary Additives",
    description: "Our products are free from artificial preservatives, colors, and flavors - just pure, natural goodness.",
  },
  {
    icon: Users,
    title: "Trusted by Families",
    description: "Generations of families have trusted Kavigai Foods for their traditional food needs.",
  },
  {
    icon: Sparkles,
    title: "Authentic Taste & Purity",
    description: "Experience the genuine flavors of Tamil Nadu with every bite of our carefully crafted products.",
  },
]

export function WhyUs() {
  return (
    <section id="why-us" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-accent font-medium tracking-wide uppercase text-sm mb-4">
            Why Choose Us
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            The Kavigai Foods Difference
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            What sets us apart is our unwavering commitment to quality, tradition, and authenticity 
            in everything we create.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="flex gap-4 p-6 bg-background rounded-lg border border-border hover:shadow-md transition-shadow"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <reason.icon className="w-6 h-6" />
                </div>
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
