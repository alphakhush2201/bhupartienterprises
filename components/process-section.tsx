import { ClipboardList, Cog, HeadphonesIcon } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Understand Requirements",
    description: "We begin with a detailed consultation to understand your business needs, challenges, and goals. Our experts analyze your current setup and identify areas for improvement.",
  },
  {
    number: "02",
    icon: Cog,
    title: "Design & Implement",
    description: "Based on your requirements, we design a customized solution and handle the complete implementation — from procurement to installation and configuration.",
  },
  {
    number: "03",
    icon: HeadphonesIcon,
    title: "Support & Maintenance",
    description: "Our relationship doesn&apos;t end at deployment. We provide ongoing support, maintenance, and upgrades to ensure your systems run smoothly.",
  },
]

export function ProcessSection() {
  return (
    <section id="process" className="py-20 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
            Our Process
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Simple. Efficient. Reliable.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Our streamlined process ensures you get the best solutions with minimal disruption to your business.
          </p>
        </div>

        {/* Process steps */}
        <div className="relative">
          {/* Connection line */}
          <div className="absolute left-1/2 top-0 bottom-0 hidden w-px bg-border lg:block" />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-8">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="relative"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Step card */}
                <div className="rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
                  {/* Step number */}
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-5xl font-bold text-primary/20">
                      {step.number}
                    </span>
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <step.icon className="h-7 w-7" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow connector for mobile */}
                {index < steps.length - 1 && (
                  <div className="flex justify-center py-4 lg:hidden">
                    <div className="h-8 w-px bg-border" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
