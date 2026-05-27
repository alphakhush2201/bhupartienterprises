"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/">
            <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="space-y-8">
          {/* Title */}
          <div className="space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground">
              Last updated: {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
            </p>
          </div>

          {/* Introduction */}
          <section className="space-y-4">
            <p className="text-foreground/90 leading-relaxed">
              At Bhuparti Enterprises, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
            </p>
          </section>

          {/* Information We Collect */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground">
              1. Information We Collect
            </h2>
            <div className="space-y-3 text-foreground/90 leading-relaxed">
              <p>We may collect the following types of information:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>
                  <strong>Personal Information:</strong> Name, email address, phone number, company name, and address when you contact us or request a consultation.
                </li>
                <li>
                  <strong>Business Information:</strong> Details about your business needs, industry, and technical requirements to provide tailored solutions.
                </li>
                <li>
                  <strong>Technical Data:</strong> IP address, browser type, operating system, and browsing behavior on our website.
                </li>
                <li>
                  <strong>Communication Data:</strong> Records of correspondence when you contact us via email, phone, or contact forms.
                </li>
              </ul>
            </div>
          </section>

          {/* How We Use Your Information */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground">
              2. How We Use Your Information
            </h2>
            <div className="space-y-3 text-foreground/90 leading-relaxed">
              <p>We use the collected information for the following purposes:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>To provide and maintain our IT solutions and services</li>
                <li>To respond to your inquiries and provide customer support</li>
                <li>To send you relevant updates about our services, promotions, and industry news</li>
                <li>To improve our website, products, and services</li>
                <li>To comply with legal obligations and protect our rights</li>
                <li>To process transactions and manage your account</li>
              </ul>
            </div>
          </section>

          {/* Information Sharing */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground">
              3. Information Sharing and Disclosure
            </h2>
            <div className="space-y-3 text-foreground/90 leading-relaxed">
              <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>
                  <strong>Service Providers:</strong> With trusted partners who assist us in delivering our services (e.g., hardware vendors, software providers).
                </li>
                <li>
                  <strong>Legal Requirements:</strong> When required by law or to protect our rights, privacy, safety, or property.
                </li>
                <li>
                  <strong>Business Transfers:</strong> In connection with any merger, acquisition, or sale of company assets.
                </li>
                <li>
                  <strong>With Your Consent:</strong> When you have given us explicit permission to share your information.
                </li>
              </ul>
            </div>
          </section>

          {/* Data Security */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground">
              4. Data Security
            </h2>
            <p className="text-foreground/90 leading-relaxed">
              We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encryption, secure servers, and regular security assessments. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          {/* Data Retention */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground">
              5. Data Retention
            </h2>
            <p className="text-foreground/90 leading-relaxed">
              We retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. When your information is no longer needed, we will securely delete or anonymize it.
            </p>
          </section>

          {/* Your Rights */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground">
              6. Your Rights
            </h2>
            <div className="space-y-3 text-foreground/90 leading-relaxed">
              <p>You have the following rights regarding your personal information:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>
                  <strong>Access:</strong> Request a copy of the personal data we hold about you.
                </li>
                <li>
                  <strong>Correction:</strong> Request correction of any inaccurate or incomplete information.
                </li>
                <li>
                  <strong>Deletion:</strong> Request deletion of your personal data, subject to legal requirements.
                </li>
                <li>
                  <strong>Opt-out:</strong> Unsubscribe from marketing communications at any time.
                </li>
                <li>
                  <strong>Portability:</strong> Request a copy of your data in a structured, machine-readable format.
                </li>
              </ul>
            </div>
          </section>

          {/* Cookies */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground">
              7. Cookies and Tracking Technologies
            </h2>
            <p className="text-foreground/90 leading-relaxed">
              Our website may use cookies and similar tracking technologies to enhance your browsing experience, analyze website traffic, and understand where our visitors are coming from. You can control cookie preferences through your browser settings. Disabling cookies may affect certain features of our website.
            </p>
          </section>

          {/* Third-Party Links */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground">
              8. Third-Party Links
            </h2>
            <p className="text-foreground/90 leading-relaxed">
              Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party websites you visit.
            </p>
          </section>

          {/* Children's Privacy */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground">
              9. Children&apos;s Privacy
            </h2>
            <p className="text-foreground/90 leading-relaxed">
              Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected personal data from a child without parental consent, we will take steps to delete that information.
            </p>
          </section>

          {/* Changes to Policy */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground">
              10. Changes to This Privacy Policy
            </h2>
            <p className="text-foreground/90 leading-relaxed">
              We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by posting the updated policy on our website with a new effective date. We encourage you to review this Privacy Policy periodically.
            </p>
          </section>

          {/* Contact Us */}
          <section className="space-y-4">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground">
              11. Contact Us
            </h2>
            <div className="space-y-3 text-foreground/90 leading-relaxed">
              <p>If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:</p>
              <div className="bg-secondary/50 rounded-lg p-6 space-y-2">
                <p><strong>Bhuparti Enterprises</strong></p>
                <p>Gurugram, Haryana, India</p>
                <p>Email: <a href="mailto:info@bhuparti.com" className="text-primary hover:underline">info@bhuparti.com</a></p>
                <p>Phone: <a href="tel:+919876543210" className="text-primary hover:underline">+91 98765 43210</a></p>
              </div>
            </div>
          </section>

          {/* Acknowledgment */}
          <section className="pt-8 border-t border-border">
            <p className="text-muted-foreground text-sm">
              By using our website or services, you acknowledge that you have read and understood this Privacy Policy and agree to its terms.
            </p>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} Bhuparti Enterprises. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
