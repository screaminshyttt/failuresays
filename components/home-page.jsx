'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import AnimatedMark from '@/components/animated-mark'
import ArticleCard, { EmptyState } from '@/components/article-card'

const FadeUp = ({ children, delay = 0 }) => (
  <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, delay, ease: [0.22,1,0.36,1] }}>
    {children}
  </motion.div>
)

function useArticles(initialArticles) {
  const [all, setAll] = useState(initialArticles || [])
  const [loading, setLoading] = useState(!initialArticles)
  useEffect(() => {
    if (initialArticles) return
    fetch('/api/articles').then(r => r.json()).then(d => { setAll(d.articles || []); setLoading(false) }).catch(() => setLoading(false))
  }, [])
  return { all, loading }
}

const HOME_DEFAULTS = {
  hero: {
    eyebrow: 'FailureSays \u00b7 Est. 2026',
    intro: 'Venture capital, startup strategy, and the ideas shaping modern businesses.',
    headlineLines: ['A broken thesis', 'can teach more,', 'than the', 'successful outcome.'],
    ctaPrimaryLabel: 'Read Latest', ctaPrimaryHref: '/blog',
    ctaSecondaryLabel: '', ctaSecondaryHref: '',
  },
  sections: [
    { eyebrow: '01 — Fresh', title: 'Latest Articles', description: 'The most recent pieces.', href: '/blog' },
  ],
}

function mergeHome(p) {
  return {
    hero: { ...HOME_DEFAULTS.hero, ...(p.hero || {}) },
    sections: Array.isArray(p.sections) && p.sections.length ? p.sections : HOME_DEFAULTS.sections,
  }
}

function useHomeContent(initialPage) {
  // The server normally sends the saved content with the page, so it shows
  // immediately. If it couldn't, hide the CMS text until the browser loads it,
  // so the built-in defaults never flash before being replaced.
  const [content, setContent] = useState(initialPage ? mergeHome(initialPage) : HOME_DEFAULTS)
  const [ready, setReady] = useState(!!initialPage)
  useEffect(() => {
    if (initialPage) return
    fetch('/api/pages/home').then(r => r.json()).then(d => {
      const p = d?.page
      if (!p) return
      setContent(mergeHome(p))
    }).catch(() => {}).finally(() => setReady(true))
  }, [])
  return { ...content, ready }
}

export default function HomePage({ initialPage = null, initialArticles = null }) {
  const { all, loading } = useArticles(initialArticles)
  const content = useHomeContent(initialPage)
  const hero = content.hero || HOME_DEFAULTS.hero
  const S = (i) => content.sections?.[i] || HOME_DEFAULTS.sections[i]
  // Wisdom was removed, so skip any button (including saved ones) that still points there.
  const heroButtons = [
    { label: hero.ctaPrimaryLabel, href: hero.ctaPrimaryHref },
    { label: hero.ctaSecondaryLabel, href: hero.ctaSecondaryHref },
  ].filter(btn => btn.label && btn.href && !btn.href.startsWith('/wisdom'))

  return (
    <div className="bg-transparent">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="container-editorial pt-4 md:pt-6 pb-24 md:pb-32">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 relative">
              <motion.div initial={initialPage ? false : { opacity: 0, y: 20 }} animate={content.ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ duration: 0.8 }}>
                <div className="eyebrow-accent">{hero.eyebrow}</div>
                <p className="mt-6 text-muted text-lg max-w-lg">{hero.intro}</p>
                <h1 className="display mt-8 text-[40px] xs:text-[48px] sm:text-[64px] md:text-[84px] lg:text-[96px] leading-[1.02] md:leading-[1.02] break-words">
                  {(hero.headlineLines || []).map((ln, i, arr) => (
                    <span key={i} className={i === arr.length - 1 ? 'text-muted' : ''}>
                      {ln}{i < arr.length - 1 ? <br /> : null}
                    </span>
                  ))}
                </h1>
                {heroButtons.length > 0 && (
                  <div className="mt-12 flex flex-wrap items-center gap-4">
                    {heroButtons.map((btn, i) => (
                      <Link key={i} href={btn.href} className={i === 0 ? 'btn-primary' : 'btn-ghost'}>
                        {btn.label} {i === 0 ? <ArrowRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                      </Link>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
            <div className="lg:col-span-5 relative flex justify-center">
              <AnimatedMark size={520} />
            </div>
          </div>
        </div>
      </section>

      {/* LATEST ARTICLES - first one dark card, rest normal. Uses distinct 'stone' tone. */}
      <SectionShell eyebrow={S(0).eyebrow} title={S(0).title} href={S(0).href} description={S(0).description} tone="stone">
        <LatestGrid articles={all.slice(0, 6)} loading={loading} />
      </SectionShell>
    </div>
  )
}

function SectionShell({ eyebrow, title, href, description, children, tone = 'paper' }) {
  const bg =
    tone === 'cream' ? 'bg-cream' :
    tone === 'stone' ? 'bg-white/60' :
    tone === 'grey' ? 'bg-transparent' :
    'bg-transparent'
  return (
    <section className={`${bg} py-24 border-t border-rule`}>
      <div className="container-editorial">
        <FadeUp>
          <div className="text-center flex flex-col items-center">
            <div className="section-index"><b>{eyebrow}</b></div>
            <h2 className="display mt-4 text-5xl md:text-7xl">{title}</h2>
            {description && <p className="mt-4 mx-auto max-w-xl text-muted">{description}</p>}
            {href && <Link href={href} className="inline-flex items-center gap-1.5 mt-6 text-xs uppercase tracking-[0.24em] link-underline">View all <span className="text-lime">&rarr;</span></Link>}
          </div>
        </FadeUp>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  )
}

function LatestGrid({ articles, loading }) {
  if (loading) return <div className="grid md:grid-cols-3 gap-6"><Skeletons count={3} /></div>
  if (!articles.length) return <EmptyState />
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {articles.slice(0, 3).map(a => <ArticleCard key={a.id} article={a} variant="row" />)}
    </div>
  )
}

function Skeletons({ count = 3, dark = false, large = false }) {
  return Array.from({ length: count }).map((_, i) => (
    <div key={i} className={`${dark ? 'bg-white/5 border-white/10' : 'bg-white border-rule'} border ${large ? 'h-[520px]' : 'h-[440px]'} animate-pulse`} />
  ))
}
