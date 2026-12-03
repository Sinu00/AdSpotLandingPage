import type React from "react"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "About Us: Event Planners & Decorators in Kasaragod",
  description:
    "Meet ADSPOT EVENT (AdSpot), the event planning and decoration team in Kasaragod, Kerala, behind weddings, corporate events and celebrations since 2020.",
  path: "/about",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
