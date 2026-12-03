'use client'
import { useEffect, useState } from 'react'
import BlockRenderer from '@/components/article/blocks'
import MetricsHero from '@/components/article/metrics-hero'

export default function AboutPage({ initialPage = null }) {
  // Saved content normally comes from the server with the page; if not, load it here.
  const [page, setPage] = useState(initialPage)
  const [loading, setLoading] = useState(!initialPage)

  useEffect(() => {
    if (initialPage) return
    fetch('/api/pages/about').then(r => r.json()).then(d => { setPage(d.page || null); setLoading(false) }).catch(() => setLoading(false))
  }, [])

  const p = page || {}
  return (
    <div className="bg-transparent">
      <section className="container-editorial-wide pt-8 md:pt-12 pb-6 text-center">
        <div className="max-w-[760px] mx-auto">
          {p.eyebrow && <div className="eyebrow-accent justify-center">{p.eyebrow}</div>}
          <h1 className="page-heading mt-4 anim-fade-up">{p.title || 'ABOUT.'}</h1>
          {p.subtitle && <p className="mt-8 text-lg md:text-xl text-muted leading-relaxed max-w-2xl mx-auto">{p.subtitle}</p>}
          <div className="mt-8 flex justify-center"><span className="w-16 h-[3px] bg-lime anim-line-grow" style={{ '--d': '200ms' }} /></div>
        </div>
      </section>

      <section className="container-editorial-wide pb-24">
        <div className="max-w-[760px] mx-auto">
          {loading ? (
            <div className="space-y-4">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-5 bg-white/60 border border-rule animate-pulse" />)}</div>
          ) : (
            <BlockRenderer blocks={p.blocks || []} MetricsHero={MetricsHero} />
          )}
        </div>
      </section>
    </div>
  )
}
