import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container px-4 py-14 md:py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-block">
              <Image
                src="/logo/adspotlogo.jpg"
                alt="AdSpot Event Logo"
                width={180}
                height={60}
                className="h-12 w-auto"
              />
            </Link>
            <p className="mt-4 text-gray-400">
              Event planning and decoration in Kasaragod since 2010. Weddings, corporate events, birthdays and more.
            </p>
            <div className="mt-6 flex space-x-4">
              <Link
                href="https://www.instagram.com/adspot_event"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-gray-400 transition-colors hover:bg-gold-500 hover:text-white"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link
                href="https://www.facebook.com/adspot.kasaragod/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-gray-400 transition-colors hover:bg-gold-500 hover:text-white"
              >
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/services" className="text-gray-400 transition-colors hover:text-gold-500">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-gray-400 transition-colors hover:text-gold-500">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 transition-colors hover:text-gold-500">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 transition-colors hover:text-gold-500">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 flex-shrink-0 text-gold-500" />
                <div>
                  <a href="tel:+917736353636" className="block text-gray-400 hover:text-gold-500">+91 77363 53636</a>
                  <a href="tel:+918907488000" className="block text-gray-400 hover:text-gold-500">+91 89074 88000</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 flex-shrink-0 text-gold-500" />
                <a href="mailto:adspotadvt@gmail.com" className="text-gray-400 hover:text-gold-500">adspotadvt@gmail.com</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 flex-shrink-0 text-gold-500" />
                <a
                  href="https://maps.google.com/?cid=7121169159539239525"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-gold-500"
                >
                  Bandichal Complex, Kasaragod, Kerala 671121
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Plan Your Event</h3>
            <p className="mt-4 leading-relaxed text-gray-400">
              Tell us your date, venue and idea on WhatsApp and we&apos;ll get back to you.
            </p>
            <Button asChild className="mt-4 w-full bg-gold-500 hover:bg-gold-600">
              <a
                href="https://wa.me/917736353636?text=Hi%20AdSpot!%20I'm%20planning%20an%20event%20and%20would%20like%20to%20know%20more."
                target="_blank"
                rel="noopener noreferrer"
              >
                Message on WhatsApp
              </a>
            </Button>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} ADSPOT EVENT. All rights reserved.
            </p>
            <div className="flex gap-4">
              <Link href="/privacy-policy" className="text-sm text-gray-400 hover:text-gold-500">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
