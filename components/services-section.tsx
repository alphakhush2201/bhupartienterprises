import { 
  Monitor, 
  CreditCard, 
  Wifi, 
  Camera, 
  Bot, 
  Headphones 
} from "lucide-react"

const services = [
  {
    icon: Monitor,
    title: "IT Hardware Solutions",
    description: "Computers, servers, accessories, and enterprise hardware for all your business needs.",
    features: ["Computers & Laptops", "Servers & Storage", "Peripherals & Accessories"],
  },
  {
    icon: CreditCard,
    title: "Billing & POS Systems",
    description: "Complete billing solutions including software, POS machines, printers, and barcode systems.",
    features: ["Retail Billing Software", "POS Machines", "Thermal & Barcode Printers"],
  },
  {
    icon: Wifi,
    title: "Networking Solutions",
    description: "Office networking infrastructure including WiFi setup, routers, switches, and cabling.",
    features: ["Office Networking", "WiFi Setup", "Network Infrastructure"],
  },
  {
    icon: Camera,
    title: "CCTV & Surveillance",
    description: "Complete security solutions with CCTV installation, IP cameras, and monitoring systems.",
    features: ["CCTV Installation", "IP Cameras", "DVR/NVR Systems"],
  },
  {
    icon: Bot,
    title: "AI Automation Solutions",
    description: "AI-powered automation including chatbots, voice calling systems, and workflow automation.",
    features: ["AI Chatbots", "Voice Calling Systems", "Workflow Automation"],
  },
  {
    icon: Headphones,
    title: "IT Support & Consultation",
    description: "Professional IT support, system setup, maintenance, and technology consulting services.",
    features: ["System Setup", "Maintenance", "Technology Consulting"],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
            Our Services
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Comprehensive Technology Solutions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            From hardware to AI automation, we provide end-to-end technology 
            services to help your business thrive.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <service.icon className="h-7 w-7" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
