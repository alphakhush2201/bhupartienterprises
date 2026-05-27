import Link from "next/link"
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section id="contact" className="py-20 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-indigo-600 px-8 py-16 lg:px-16 lg:py-24">
          {/* Background decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/4 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          </div>

          <div className="relative grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left content */}
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Let&apos;s Build Your Business Infrastructure
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-white/80 text-pretty">
                Ready to transform your business with the right technology? 
                Get in touch with our experts for a free consultation and discover 
                how we can help you grow.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Button size="lg" variant="secondary" asChild className="w-full sm:w-auto">
                  <Link href="tel:+919876543210">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now
                  </Link>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  asChild 
                  className="w-full sm:w-auto bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href="mailto:info@bhuparti.com">
                    <Mail className="mr-2 h-4 w-4" />
                    Email Us
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right content - Contact info */}
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm p-8">
              <h3 className="text-xl font-semibold text-white mb-6">
                Contact Information
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Phone</p>
                    <p className="text-white font-medium">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                    <Mail className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Email</p>
                    <p className="text-white font-medium">info@bhuparti.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Address</p>
                    <p className="text-white font-medium">
                      123 Business Park, Tech Hub<br />
                      Mumbai, Maharashtra 400001
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <Link 
                  href="#services" 
                  className="inline-flex items-center text-sm font-medium text-white hover:underline"
                >
                  View all services
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
