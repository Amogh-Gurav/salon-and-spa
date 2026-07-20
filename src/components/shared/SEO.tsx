import { useEffect } from "react"

const SITE_NAME = "Monsoon Salon & Spa"
const SITE_URL = "https://www.monsoonsalonspa.com"
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`

type SEOProps = {
  title: string
  description: string
  path: string
  image?: string
  noindex?: boolean
}

function setMetaByName(name: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute("name", name)
    document.head.appendChild(el)
  }
  el.setAttribute("content", content)
}

function setMetaByProperty(property: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[property="${property}"]`)
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute("property", property)
    document.head.appendChild(el)
  }
  el.setAttribute("content", content)
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement("link")
    el.setAttribute("rel", "canonical")
    document.head.appendChild(el)
  }
  el.setAttribute("href", href)
}

/**
 * Applies per-page title, meta description, canonical URL, Open Graph and
 * Twitter Card tags. Renders nothing — side-effect only.
 */
export function SEO({ title, description, path, image = DEFAULT_IMAGE, noindex = false }: SEOProps) {
  useEffect(() => {
    const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`
    const url = `${SITE_URL}${path}`

    document.title = fullTitle
    setMetaByName("description", description)
    setMetaByName("robots", noindex ? "noindex, nofollow" : "index, follow")
    setCanonical(url)

    setMetaByProperty("og:title", fullTitle)
    setMetaByProperty("og:description", description)
    setMetaByProperty("og:url", url)
    setMetaByProperty("og:image", image)
    setMetaByProperty("og:type", "website")
    setMetaByProperty("og:site_name", SITE_NAME)

    setMetaByName("twitter:card", "summary_large_image")
    setMetaByName("twitter:title", fullTitle)
    setMetaByName("twitter:description", description)
    setMetaByName("twitter:image", image)
  }, [title, description, path, image, noindex])

  return null
}
