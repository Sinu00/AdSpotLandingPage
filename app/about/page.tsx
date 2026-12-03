"use client"

import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Award, Users, Heart, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for perfection in every detail, ensuring each event exceeds expectations."
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with our clients to bring their unique vision to life."
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Dedicated to creating magical moments and unforgettable experiences."
  },
  {
    icon: Sparkles,
    title: "Innovation",
    description: "Constantly evolving and bringing fresh ideas to every event."
  }
]

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[400px] w-full">
        <Image
          src="/images/about-hero.jpg"
          alt="Event decoration by AdSpot in Kasaragod"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50">
          <div className="container flex h-full items-center px-4">
            <div>
              <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
                About Us
              </h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/90">
                Creating magical moments in Kasaragod since 2010
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="w-full bg-white py-20 lg:py-24">
        <div className="container px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Our Story
            </h2>
            <div className="mt-6 space-y-6 text-lg text-gray-600">
              <p>
                Founded in 2010, AdSpot has grown from a small local event planning service to one of
                Kasaragod&apos;s most trusted names in event management and decoration.
              </p>
              <p>
                Our journey began with a simple vision: to create extraordinary experiences that leave
                lasting impressions. Today, we continue to bring that vision to life through our
                dedication to excellence and attention to detail.
              </p>
              <p>
                With a team of passionate professionals and years of experience, we&apos;ve had the privilege
                of being part of countless special moments, from intimate celebrations to grand corporate
                events.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative w-full bg-gray-50 py-20 lg:py-24">
        <div className="container px-4">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Our Values
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">
              The principles that guide us in creating exceptional experiences
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div
                  key={index}
                  className="flex flex-col items-center rounded-lg bg-white p-6 text-center shadow-md"
                >
                  <div className="mb-4 rounded-full bg-gold-50 p-3">
                    <Icon className="h-6 w-6 text-gold-500" />
                  </div>
                  <h3 className="mb-2 font-serif text-xl font-semibold text-gray-900">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full bg-white py-20 lg:py-24">
        <div className="container px-4 text-center">
          <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Let&apos;s Create Something Special Together
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">
            Ready to start planning your perfect event? Get in touch with our team today.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="gap-2 bg-gold-500 hover:bg-gold-600">
              <Link href="/contact">
                Contact Us
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
} 