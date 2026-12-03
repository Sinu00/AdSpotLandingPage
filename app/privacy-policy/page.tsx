import Link from "next/link"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How the ADSPOT EVENT website handles the information you share when you contact us.",
  path: "/privacy-policy",
})

export default function PrivacyPolicyPage() {
  return (
    <section className="w-full bg-white pb-24 pt-36 lg:pt-40">
      <div className="container max-w-3xl px-4">
        <h1 className="font-serif text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">Privacy Policy</h1>
        <p className="mt-4 text-gray-500">Last updated: 3 December 2026</p>

        <div className="mt-12 space-y-10 text-lg leading-relaxed text-gray-600">
          <p>
            This page explains how ADSPOT EVENT (&ldquo;AdSpot&rdquo;, &ldquo;we&rdquo;) handles information on
            adspotevent.com.
          </p>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-gray-900">What we collect</h2>
            <p className="mt-2">
              The website does not ask you to create an account and does not use analytics or advertising cookies. When
              you fill in the enquiry form, the details you type (your name, the occasion, date, venue, guest count,
              budget and any notes) are not stored on this website. They are placed into a WhatsApp message that opens
              on your device, and they reach us only if you choose to send it.
            </p>
            <p className="mt-2">
              Our hosting provider keeps standard technical logs (such as IP address and pages requested) to run and
              protect the website.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-gray-900">How we use it</h2>
            <p className="mt-2">
              We use the details you send us by WhatsApp, phone or email only to reply to your enquiry and to plan your
              event. We do not sell or rent your information.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-gray-900">Third-party services</h2>
            <p className="mt-2">
              Messages you send through WhatsApp are handled under WhatsApp&rsquo;s own privacy policy. The Instagram
              section of our homepage shows posts from our public Instagram account.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-gray-900">Contact</h2>
            <p className="mt-2">
              To ask about or remove information you have shared with us, call{" "}
              <a href="tel:+917736353636" className="font-medium text-gold-600 underline underline-offset-4 hover:text-gold-700">
                +91 7736353636
              </a>{" "}
              or email{" "}
              <a href="mailto:adspotadvt@gmail.com" className="font-medium text-gold-600 underline underline-offset-4 hover:text-gold-700">
                adspotadvt@gmail.com
              </a>
              . You can also reach us through our{" "}
              <Link href="/contact" className="font-medium text-gold-600 underline underline-offset-4 hover:text-gold-700">
                contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
