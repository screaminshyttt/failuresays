'use client'
import { usePathname } from 'next/navigation'

// A short CSS fade when moving between pages. It never delays the new page
// (no exit animation to wait for) and doesn't run on the first load.
export default function PageTransition({ children }) {
  const pathname = usePathname()
  return (
    <main key={pathname} className="min-h-[70vh] anim-fade-in" style={{ '--d': '0ms' }}>
      {children}
    </main>
  )
}
