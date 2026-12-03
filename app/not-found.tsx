import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] w-full items-center bg-white pb-24 pt-40">
      <div className="container px-4 text-center">
        <p className="font-semibold text-gold-600">404</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-gray-600">
          The page you&apos;re looking for has moved or no longer exists.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild className="bg-gold-500 hover:bg-gold-600">
            <Link href="/">Back to Home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/portfolio">View Portfolio</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
