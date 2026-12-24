import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getMeta } from '../data/seo.mjs'

export default function PageSEO() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const seo = getMeta(pathname)
    document.title = seo.title

    // Update the metadata emitted by Vite rather than creating duplicates.
    document.head.querySelectorAll('[data-portfolio-seo]').forEach(node => node.remove())

    for (const [attribute, key, value] of seo.tags) {
      // Remove a matching manually-added tag, if any.
      document.head.querySelectorAll(`meta[${attribute}="${key}"]`).forEach(node => node.remove())
      const element = document.createElement('meta')
      element.setAttribute(attribute, key)
      element.content = value
      element.setAttribute('data-portfolio-seo', '')
      document.head.appendChild(element)
    }

    document.head.querySelectorAll('link[rel="canonical"]').forEach(node => node.remove())
    if (seo.canonical) {
      const canonical = document.createElement('link')
      canonical.rel = 'canonical'
      canonical.href = seo.canonical
      canonical.setAttribute('data-portfolio-seo', '')
      document.head.appendChild(canonical)
    }

    if (seo.structuredData) {
      const schema = document.createElement('script')
      schema.type = 'application/ld+json'
      schema.setAttribute('data-portfolio-seo', '')
      schema.textContent = JSON.stringify(seo.structuredData)
      document.head.appendChild(schema)
    }
  }, [pathname])

  // BrowserRouter permits ordinary document fragment links again.
  useEffect(() => {
    if (!hash || hash.startsWith('#/')) return
    let id
    try { id = decodeURIComponent(hash.slice(1)) } catch { return }
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}
