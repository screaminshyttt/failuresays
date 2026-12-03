'use client'
import { useEffect, useState, useMemo } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { CATEGORIES } from '@/lib/brand'
import ArticleCard, { EmptyState } from '@/components/article-card'

export default function WisdomPage() {
  const [all, setAll] = useState([])
  const [loading, setLoading] = useState(true)
  const [q, setQ] = useState('')
  const [heroReady, setHeroReady] = useState(false)
  const [hero, setHero] = useState({ eyebrow: 'Knowledge Hub', title: 'WISDOM.', subtitle: 'Everything worth knowing, organized. Startup analyses, company improvement ideas, case studies, startup ideas, and failures & lessons — all in one place.', searchPlaceholder: 'Search all wisdom…' })

  useEffect(() => {
    fetch('/api/articles').then(r => r.json()).then(d => { setAll(d.articles || []); setLoading(false) })
    fetch('/api/pages/wisdom').then(r => r.json()).then(d => { if (d?.page) setHero(h => ({ ...h, ...d.page })) }).catch(() => {}).finally(() => setHeroReady(true))
  }, [])

  const filtered = useMemo(() => {
    return all.filter(a => {
      if (q) {
        const s = (a.title + ' ' + (a.excerpt||'') + ' ' + (a.tags||[]).join(' ')).toLowerCase()
        if (!s.includes(q.toLowerCase())) return false
      }
      return true
    })
  }, [all, q])

  return (
    <div className="bg-transparent">
      {/* HERO */}
      <section className={`container-editorial-wide pt-4 md:pt-6 pb-10 md:pb-14 text-center transition-opacity duration-500 ${heroReady ? 'opacity-100' : 'opacity-0'}`}>
        <div className="eyebrow-accent">{hero.eyebrow}</div>
        <h1 className="page-heading mt-4">{hero.title}</h1>
        <p className="mt-8 mx-auto max-w-3xl text-lg md:text-xl text-muted leading-relaxed">
          {hero.subtitle}
        </p>
        
        {/* Search bar - centered */}
        <div className="mt-10 mx-auto flex items-center gap-3 border border-rule bg-white px-4 py-3 max-w-md focus-within:border-lime transition-colors">
          <Search className="w-4 h-4 text-muted" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder={hero.searchPlaceholder} className="flex-1 bg-transparent outline-none text-sm" />
        </div>
      </section>

      {/* Category tiles */}
      <section className="container-editorial-wide pb-12 border-t border-rule pt-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {CATEGORIES.filter(c => c.slug !== 'blog').map((c, i) => (
            <motion.div key={c.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }}>
              <Link href={`/wisdom/${c.slug}`} className="card-editorial p-6 block h-full">
                <div className="text-[11px] uppercase tracking-[0.24em] text-lime font-semibold">{String(i+1).padStart(2,'0')}</div>
                <div className="display text-3xl mt-4 leading-none">{c.label}</div>
                <p className="mt-4 text-sm text-muted">{c.desc}</p>
                <div className="mt-8 text-xs uppercase tracking-[0.24em]">Enter <span className="text-lime">&rarr;</span></div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container-editorial-wide py-16 border-t border-rule">
        {loading ? <div className="grid md:grid-cols-3 gap-6">{Array.from({length:6}).map((_,i)=><div key={i} className="h-[440px] bg-white border border-rule animate-pulse" />)}</div> : filtered.length === 0 ? <EmptyState label="No pieces match your filter." /> : (
          <div className="grid md:grid-cols-3 gap-6">
            {filtered.map(a => <ArticleCard key={a.id} article={a} />)}
          </div>
        )}
      </section>
    </div>
  )
}
