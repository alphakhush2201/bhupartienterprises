import { 
  Shield, 
  Wallet, 
  Target, 
  Zap, 
  Users, 
  Sparkles 
} from "lucide-react"

const reasons = [
  {
    icon: Shield,
    title: "Reliable Solutions",
    description: "We deliver dependable technology infrastructure that keeps your business running smoothly 24/7.",
  },
  {
    icon: Wallet,
    title: "Affordable Pricing",
    description: "Competitive pricing without compromising on quality. Solutions that fit every budget.",
  },
  {
    icon: Target,
    title: "Business-Focused",
    description: "We understand business needs and tailor solutions that drive real results and ROI.",
  },
  {
    icon: Zap,
    title: "Fast Deployment",
    description: "Quick turnaround times from consultation to implementation. Get up and running faster.",
  },
  {
    icon: Users,
    title: "Professional Support",
    description: "Dedicated support team available to help you with any issues or questions.",
  },
  {
    icon: Sparkles,
    title: "Modern Technology",
    description: "Stay ahead with cutting-edge solutions including AI automation and smart systems.",
  },
]

export function WhyUsSection() {
  return (
    <section id="why-us" className="py-20 lg:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
            Why Choose Us
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Your Trusted Technology Partner
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            We&apos;re committed to delivering excellence in every project we undertake.
          </p>
        </div>

        {/* Reasons grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="relative flex gap-5"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <reason.icon className="h-6 w-6" />
                </div>
              </div>

              {/* Content */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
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
