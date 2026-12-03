import type { Metadata } from "next"

export const SITE_URL = "https://adspotevent.com"
export const SITE_NAME = "ADSPOT EVENT"

const DEFAULT_IMAGE = {
  url: "/images/portfolio/wedding-1.jpg",
  width: 888,
  height: 664,
  alt: "ADSPOT EVENT - Wedding Planning & Decoration in Kasaragod",
}

type PageSeo = {
  /** Page title, without the site name (the root layout's title template appends it). */
  title: string
  description: string
  /** Path of the page, e.g. "/services". Used for the canonical URL and og:url. */
  path: string
  image?: { url: string; width: number; height: number; alt: string }
}

/**
 * Metadata for one page. Next.js replaces (not merges) `alternates`, `openGraph`
 * and `twitter` from the parent layout, so every page must set all three or it
 * inherits the homepage's canonical URL.
 */
export function pageMetadata({ title, description, path, image = DEFAULT_IMAGE }: PageSeo): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  }
}
