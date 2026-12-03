import AboutPage from '@/components/about-page'
import { getPageContent } from '@/lib/page-content'

// Served from cache and refreshed in the background; CMS saves refresh it at once.
export const revalidate = 60

export default async function About() {
  const initialPage = await getPageContent('about')
  return <AboutPage initialPage={initialPage} />
}
