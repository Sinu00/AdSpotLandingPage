import type React from "react"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Portfolio: Wedding, Corporate & Birthday Decor in Kasaragod",
  description:
    "Photos of weddings, corporate events, birthday parties, floral work, outdoor and themed events planned and decorated by ADSPOT EVENT in Kasaragod, Kerala.",
  path: "/portfolio",
  image: {
    url: "/images/portfolio/floral-1.jpg",
    width: 1272,
    height: 952,
    alt: "ADSPOT EVENT - Floral decoration in Kasaragod",
  },
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
