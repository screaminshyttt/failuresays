import HomePage from '@/components/home-page'
import { getPageContent, getPublicArticles } from '@/lib/page-content'

// Served from cache and refreshed in the background every minute; saving in
// the CMS refreshes it immediately (see revalidatePath in the API route).
export const revalidate = 60

export default async function Home() {
  const [initialPage, initialArticles] = await Promise.all([
    getPageContent('home'),
    getPublicArticles(),
  ])
  return <HomePage initialPage={initialPage} initialArticles={initialArticles} />
}
