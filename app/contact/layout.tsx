import type React from "react"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Contact Us: Book an Event Planner in Kasaragod",
  description:
    "Call +91 7736353636 or send ADSPOT EVENT a message on WhatsApp to plan your wedding, corporate event, birthday party or decoration in Kasaragod, Kerala.",
  path: "/contact",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
