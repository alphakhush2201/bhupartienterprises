import { 
  BarChart3, 
  Globe, 
  Shield, 
  MessageSquare,
  ArrowRight
} from "lucide-react"

const solutions = [
  {
    title: "Billing & Inventory System",
    description: "Comprehensive billing software with real-time inventory tracking and multi-store support.",
    icon: BarChart3,
    features: ["Real-time Analytics", "Multi-store Support", "GST Compliance"],
    color: "from-amber-500/20 to-orange-500/20",
  },
  {
    title: "Network Infrastructure",
    description: "Enterprise-grade networking solutions with monitoring and management dashboards.",
    icon: Globe,
    features: ["24/7 Monitoring", "Bandwidth Management", "Security Firewall"],
    color: "from-cyan-500/20 to-blue-500/20",
  },
  {
    title: "CCTV Monitoring System",
    description: "Advanced surveillance systems with AI-powered analytics and remote monitoring.",
    icon: Shield,
    features: ["AI Motion Detection", "Cloud Storage", "Mobile Access"],
    color: "from-emerald-500/20 to-green-500/20",
  },
  {
    title: "AI Automation Platform",
    description: "Intelligent automation for customer support, lead generation, and business workflows.",
    icon: MessageSquare,
    features: ["24/7 Chatbots", "Voice Assistants", "Workflow Automation"],
    color: "from-primary/20 to-indigo-500/20",
  },
]

export function SolutionsSection() {
  return (
    <section className="py-20 lg:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
            Solutions Showcase
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Powerful Tools for Your Business
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Explore our integrated solutions designed to streamline your operations 
            and boost productivity.
          </p>
        </div>

        {/* Solutions grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {solutions.map((solution, index) => (
            <div
              key={solution.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${solution.color} opacity-0 transition-opacity group-hover:opacity-100`} />
              
              <div className="relative p-8">
                <div className="flex items-start gap-6">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <solution.icon className="h-7 w-7" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {solution.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {solution.description}
                    </p>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {solution.features.map((feature) => (
                        <span
                          key={feature}
                          className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* Learn more link */}
                    <a
                      href="#contact"
                      className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                    >
                      Learn more
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
