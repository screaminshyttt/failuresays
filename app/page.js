import HomePage from '@/components/home-page'
import { getPageContent, getPublicArticles } from '@/lib/page-content'

// Render on every request so the saved CMS text is in the HTML straight away.
export const dynamic = 'force-dynamic'

export default async function Home() {
  const [initialPage, initialArticles] = await Promise.all([
    getPageContent('home'),
    getPublicArticles(),
  ])
  return <HomePage initialPage={initialPage} initialArticles={initialArticles} />
}
