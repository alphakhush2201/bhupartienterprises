import Link from "next/link"
import { ArrowRight, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  "IT Hardware & Software",
  "Networking Solutions",
  "CCTV & Surveillance",
  "AI Automation",
]

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background via-secondary/30 to-background pt-32 pb-20 lg:pt-40 lg:pb-32">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
            Trusted by 500+ businesses across India
          </div>

          {/* Headline */}
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
            Complete Technology Solutions for{" "}
            <span className="text-primary">Modern Businesses</span>
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground max-w-2xl mx-auto text-pretty">
            From hardware procurement to AI automation — we build smart business 
            infrastructure that helps you grow. Reliable IT, networking, and 
            surveillance solutions tailored for your needs.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="w-full sm:w-auto">
              <Link href="#contact">
                Get a Free Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="w-full sm:w-auto">
              <Link href="#services">Explore Services</Link>
            </Button>
          </div>

          {/* Trust features */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-primary" />
                {feature}
              </div>
            ))}
          </div>
        </div>

        {/* Hero visual */}
        <div className="mt-16 lg:mt-20">
          <div className="relative mx-auto max-w-5xl">
            <div className="rounded-2xl bg-gradient-to-b from-primary/10 to-transparent p-1">
              <div className="rounded-xl bg-card shadow-2xl shadow-primary/10 overflow-hidden">
                <div className="bg-secondary/50 px-4 py-3 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-red-400" />
                    <div className="h-3 w-3 rounded-full bg-yellow-400" />
                    <div className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 text-center">
                    <span className="text-xs text-muted-foreground">Business Dashboard</span>
                  </div>
                </div>
                <div className="p-8 lg:p-12">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                    {[
                      { label: "Network Uptime", value: "99.9%", color: "bg-green-500" },
                      { label: "Active Cameras", value: "48", color: "bg-primary" },
                      { label: "Daily Transactions", value: "2,847", color: "bg-amber-500" },
                      { label: "AI Tasks Automated", value: "156", color: "bg-cyan-500" },
                    ].map((stat) => (
                      <div key={stat.label} className="rounded-xl bg-secondary/50 p-4 lg:p-6">
                        <div className={`h-2 w-12 rounded-full ${stat.color} mb-4`} />
                        <p className="text-2xl lg:text-3xl font-bold text-foreground">{stat.value}</p>
                        <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
