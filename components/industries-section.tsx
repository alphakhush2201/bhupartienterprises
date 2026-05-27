import { 
  ShoppingCart, 
  Building2, 
  UtensilsCrossed, 
  GraduationCap, 
  Heart, 
  Warehouse,
  Store,
  Building
} from "lucide-react"

const industries = [
  {
    icon: ShoppingCart,
    name: "Retail Stores",
    description: "POS systems, inventory management, and security solutions for retail businesses.",
  },
  {
    icon: Building2,
    name: "Offices",
    description: "Complete IT infrastructure, networking, and collaboration tools for modern offices.",
  },
  {
    icon: UtensilsCrossed,
    name: "Restaurants",
    description: "Billing systems, order management, and surveillance for food service businesses.",
  },
  {
    icon: GraduationCap,
    name: "Schools & Colleges",
    description: "Computer labs, smart classrooms, and campus security systems for education.",
  },
  {
    icon: Heart,
    name: "Clinics & Hospitals",
    description: "Healthcare IT solutions, patient management systems, and secure networking.",
  },
  {
    icon: Warehouse,
    name: "Warehouses",
    description: "Inventory tracking, surveillance, and logistics technology solutions.",
  },
  {
    icon: Store,
    name: "Small Businesses",
    description: "Affordable and scalable technology packages for growing businesses.",
  },
  {
    icon: Building,
    name: "Enterprises",
    description: "Enterprise-grade solutions for large organizations with complex needs.",
  },
]

export function IndustriesSection() {
  return (
    <section id="industries" className="py-20 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
            Industries We Serve
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Solutions for Every Industry
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            We work with businesses across diverse sectors, delivering customized 
            technology solutions that address unique industry challenges.
          </p>
        </div>

        {/* Industries grid */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {industries.map((industry, index) => (
            <div
              key={industry.name}
              className="group rounded-2xl border border-border bg-card p-6 text-center transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Icon */}
              <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-secondary text-muted-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                <industry.icon className="h-7 w-7" />
              </div>

              {/* Content */}
              <h3 className="text-base font-semibold text-foreground mb-2">
                {industry.name}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {industry.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
