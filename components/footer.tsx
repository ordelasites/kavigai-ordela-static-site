import Link from "next/link"

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#products", label: "Products" },
  { href: "#why-us", label: "Why Us" },
  { href: "#contact", label: "Contact" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <span className="font-serif text-2xl font-bold text-background">
                Kavigai Foods
              </span>
            </Link>
            <p className="text-background/70 italic mb-4">
              &quot;Tradition you can taste&quot;
            </p>
            <p className="text-background/60 text-sm leading-relaxed">
              Bringing authentic Tamil Nadu flavors to your table with traditional recipes 
              and native ingredients.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-background mb-6">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-background/70 hover:text-background transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-background mb-6">
              Contact Us
            </h3>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href="tel:+919842462909"
                className="text-background/70 hover:text-background transition-colors"
              >
                Phone: 98424 62909
              </a>
              <a
                href="mailto:kavigaifoods@gmail.com"
                className="text-background/70 hover:text-background transition-colors"
              >
                Email: kavigaifoods@gmail.com
              </a>
              <p className="text-background/70">
                Location: Tamil Nadu, India
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/20 pt-8">
          <p className="text-center text-background/50 text-sm">
            &copy; 2026 Kavigai Foods. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
