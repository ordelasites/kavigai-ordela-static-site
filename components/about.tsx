import { Leaf, Heart, Award } from "lucide-react"

const features = [
  {
    icon: Leaf,
    title: "100% Natural",
    description: "All our products are made from native ingredients without any artificial additives or preservatives.",
  },
  {
    icon: Heart,
    title: "Made with Care",
    description: "Every product is crafted with traditional methods passed down through generations.",
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "We source only the finest ingredients to ensure authentic taste and superior quality.",
  },
]

export function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-accent font-medium tracking-wide uppercase text-sm mb-4">
            About Us
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Preserving Tamil Nadu&apos;s Culinary Heritage
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            At Kavigai Foods, we believe in keeping alive the authentic flavors and traditional preparation methods 
            that have been part of Tamil Nadu&apos;s rich food culture for centuries. Our mission is to bring these 
            time-tested recipes to modern families who value health, taste, and tradition.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-background rounded-lg p-8 text-center shadow-sm border border-border hover:shadow-md transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 text-accent mb-6">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
