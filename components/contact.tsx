import { Phone, Mail, MapPin, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

const WHATSAPP_URL = "https://api.whatsapp.com/send/?phone=919842462909&text=Hi"

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-accent font-medium tracking-wide uppercase text-sm mb-4">
            Get In Touch
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            We&apos;d Love to Hear From You
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Have questions about our products or want to place an order? 
            Reach out to us through any of the channels below.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12">
          {/* Phone */}
          <div className="bg-card rounded-lg p-8 text-center border border-border">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-6">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
              Phone
            </h3>
            <a
              href="tel:+919842462909"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              98424 62909
            </a>
          </div>

          {/* Email */}
          <div className="bg-card rounded-lg p-8 text-center border border-border">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-6">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
              Email
            </h3>
            <a
              href="mailto:kavigaifoods@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              kavigaifoods@gmail.com
            </a>
          </div>

          {/* Location */}
          <div className="bg-card rounded-lg p-8 text-center border border-border">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-6">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
              Location
            </h3>
            <p className="text-muted-foreground">
              Tamil Nadu, India
            </p>
          </div>
        </div>

        {/* WhatsApp CTA */}
        <div className="text-center">
          <p className="text-muted-foreground mb-6">
            For quick responses, chat with us on WhatsApp
          </p>
          <Button
            asChild
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2 text-base px-8"
          >
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
