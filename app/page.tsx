"use client"

import Link from "next/link"
import Image from "next/image"
import { ChevronRight, Mail, MapPin, Phone, Heart, Building2, Cake, Flower2, Palette, Gift } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { HeroCarousel } from "@/components/hero-carousel"
import { ServiceCard } from "@/components/service-card"
import { TestimonialCarousel } from "@/components/testimonial-carousel"
import { QuoteCalculator } from "@/components/quote-calculator"
import { InstagramFeed } from "@/components/instagram-feed"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative w-full" aria-label="AdSpot Event - Premium Event Planning Services in Kasaragod">
        <HeroCarousel />
        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
          <div className="container px-4 text-center">
            <h1 className="font-serif text-5xl font-semibold leading-[1.1] tracking-tight text-white sm:text-6xl md:text-7xl">
              <span className="block">Creating Magical</span>
              <span className="block text-gold-400">Moments</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">
              Wedding, corporate and birthday event decoration in Kasaragod, since 2010.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="w-full sm:w-auto bg-gold-500 hover:bg-gold-600">
                <Link href="/contact">Book Consultation</Link>
              </Button>
              <Button asChild size="lg" className="w-full sm:w-auto border-2 border-white bg-transparent text-white hover:bg-white hover:text-gray-900">
                <Link href="/portfolio">View Portfolio</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="w-full bg-white py-20 lg:py-24" aria-label="AdSpot Event Services in Kasaragod">
        <div className="container px-4">
          <div className="mb-14 text-center">
            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Our Services
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">
            We offer a wide range of event planning and decoration services to make your special day unforgettable.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <ServiceCard
              title="Wedding Planning & Decoration"
              description="Mandaps, stages, entrances and flowers, planned and set up by our team so you can enjoy the day."
              icon={Heart}
              image="/images/wedding.jpg"
              href="/services#wedding"
            />
            <ServiceCard
              title="Corporate Events"
              description="Conferences, product launches and company dinners with stage, backdrop and branded decor."
              icon={Building2}
              image="/images/corporate.jpg"
              href="/services#corporate"
            />
            <ServiceCard
              title="Birthday Celebrations"
              description="Themed setups, balloon arches and cake tables for every age, from first birthdays to fiftieths."
              icon={Cake}
              image="/images/birthday.jpg"
              href="/services#birthday"
            />
            <ServiceCard
              title="Floral Arrangements"
              description="Fresh floral installations, bouquets, centrepieces and car decoration for any occasion."
              icon={Flower2}
              image="/images/floral.jpg"
              href="/services#floral"
            />
            <ServiceCard
              title="Custom Craft Items"
              description="Handmade name boards, signage, props and personalised decor made for your event."
              icon={Palette}
              image="/images/craft.jpg"
              href="/services#craft"
            />
            <ServiceCard
              title="Luxury Hampers"
              description="Gift hampers for weddings, festivals and corporate gifting, packed to order."
              icon={Gift}
              image="/images/hamper.jpg"
              href="/services#hampers"
            />
          </div>
          <div className="mt-14 text-center">
            <Button asChild variant="outline" className="gap-2">
              <Link href="/services">
                View All Services
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="w-full bg-gray-50 py-20 lg:py-24" aria-label="AdSpot Event Portfolio - Kasaragod Event Planning">
        <div className="container px-4">
          <div className="mb-14 text-center">
            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Our Portfolio
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">
            Explore our recent work and get inspired for your next event.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { category: "Wedding", image: "/images/portfolio-wedding.jpg" },
              { category: "Corporate", image: "/images/portfolio-corporate.jpg" },
              { category: "Birthday", image: "/images/portfolio-birthday.jpg" },
              { category: "Floral", image: "/images/portfolio-floral.jpg" },
              { category: "Outdoor", image: "/images/portfolio-outdoor.jpg" },
              { category: "Themed", image: "/images/portfolio-themed.jpg" },
            ].map((item, index) => (
              <Link
                key={index}
                href={`/portfolio#${item.category.toLowerCase()}`}
                className="group overflow-hidden rounded-lg shadow-md transition-all hover:shadow-xl"
                aria-label={`View ${item.category} events by AdSpot Event in Kasaragod`}
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={`${item.category} decoration by AdSpot Event in Kasaragod`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
                    <div className="absolute bottom-0 w-full p-4">
                      <h3 className="text-xl font-bold text-white">{item.category}</h3>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Button asChild className="gap-2 bg-gold-500 hover:bg-gold-600">
              <Link href="/portfolio">
                View Full Portfolio
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="w-full bg-white py-20 lg:py-24" aria-label="AdSpot Event Client Testimonials - Kasaragod">
        <div className="container px-4">
          <div className="mb-14 text-center">
            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Client Testimonials
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">
            Five-star reviews from our clients on Google.
            </p>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      {/* Quote Calculator */}
      <section className="w-full bg-gray-50 py-20 lg:py-24" aria-label="AdSpot Event Quote Calculator - Kasaragod">
        <div className="container px-4">
          <div className="mb-14 text-center">
            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Get a Quick Estimate
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">
              Pick your event type and guest count for a rough idea of the cost. We'll send an exact quote after we talk.
            </p>
          </div>
          <div className="mx-auto max-w-3xl">
            <QuoteCalculator />
          </div>
        </div>
      </section>

      {/* Contact Preview */}
      <section className="w-full bg-white py-20 lg:py-24" aria-label="Contact AdSpot Event - Kasaragod Event Planning">
        <div className="container px-4">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-lg">
              <Image
                src="/images/contact.jpg"
                alt="Contact AdSpot Event - Kasaragod Event Planning Services"
                width={800}
                height={500}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                Let's Create Something Special
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Planning an event in Kasaragod? Call or WhatsApp us with your date and venue, and we'll help you bring your idea to life.
              </p>
              <div className="mt-8 space-y-4">
                <a href="tel:+917736353636" className="flex items-center gap-3 text-gray-600 hover:text-gold-600">
                  <Phone className="h-5 w-5 text-gold-500" />
                  <span>+91 77363 53636 / +91 89074 88000</span>
                </a>
                <a href="mailto:adspotadvt@gmail.com" className="flex items-center gap-3 text-gray-600 hover:text-gold-600">
                  <Mail className="h-5 w-5 text-gold-500" />
                  <span>adspotadvt@gmail.com</span>
                </a>
                <a
                  href="https://maps.google.com/?cid=7121169159539239525"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-600 hover:text-gold-600"
                >
                  <MapPin className="h-5 w-5 text-gold-500" />
                  <span>Bandichal Complex, Kasaragod, Kerala</span>
                </a>
              </div>
              <div className="mt-8">
                <Button asChild className="gap-2 bg-gold-500 hover:bg-gold-600">
                  <Link href="/contact">
                    Contact Us
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Feed Preview */}
      <section className="w-full bg-gray-50 py-20 lg:py-24" aria-label="AdSpot Event Instagram - Kasaragod Event Planning">
        <div className="container px-4">
          <div className="mb-14 text-center">
            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Follow Us on Instagram
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">
              Our latest setups, straight from @adspot_event.
            </p>
          </div>
          <InstagramFeed />
          <div className="mt-8 text-center">
            <Button asChild variant="outline" className="gap-2">
              <Link href="https://www.instagram.com/adspot_event" target="_blank" rel="noopener noreferrer">
                View on Instagram
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
