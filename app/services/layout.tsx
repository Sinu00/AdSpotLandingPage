import type React from "react"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Event Planning & Decoration Services in Kasaragod",
  description:
    "Wedding planning and decoration, corporate events, birthday celebrations, floral arrangements, custom craft items and luxury hampers in Kasaragod, Kerala. See what ADSPOT EVENT can plan and decorate for you.",
  path: "/services",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
